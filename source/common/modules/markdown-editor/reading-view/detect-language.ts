/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Language detection
 * CVM-Role:        Utility
 * Maintainer:      Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This file contains the functions that work out in which
 *                  language a line of dialogue is spoken. They are made for
 *                  lines that are only a few words long: Every word counts for
 *                  the languages that commonly use it, words that are not in
 *                  any list are judged by their letters, and lines that remain
 *                  unclear follow the lines around them.
 *
 * END HEADER
 */

import { WORDS } from './language-words'

export type Language = keyof typeof WORDS

const LANGUAGES = Object.keys(WORDS) as Language[]

/**
 * Dialects share most of their words with the language they belong to. Thus, a
 * line only counts as a dialect if it contains words that are typical for it.
 */
const PARENTS: Partial<Record<Language, Language>> = { nap: 'it', vec: 'it', bar: 'de' }

const familyOf = (language: Language): Language => PARENTS[language] ?? language

// How much a word counts (as natural logarithms of its probability)
const COMMON_WORD = -6 // The word is in the list of the language
const OTHER_WORD = -12 // It is not
const SHARED_WORD = -7.25 // A dialect uses the word of the language it belongs to
const MAX_LETTER_SCORE = 1.5 // What the letters of a word can add at most

/**
 * Some languages are spoken less often than others, so they need to be more
 * obvious: Most dialogue is in German. But lines without a translation do not
 * need one, so these are in English.
 */
const HANDICAPS: Partial<Record<Language, number>> = { fr: 1, it: 1, en: 2, nl: 2, sv: 2, la: 2 }
const UNTRANSLATED_HANDICAPS: typeof HANDICAPS = { de: 3, fr: 3, it: 3, nl: 3, sv: 3, la: 3 }

// A line is clear if the best language leads the next one by this much
const CLEAR_LEAD = 3
// How much the lines around an unclear line count, and how many there are
const NEIGHBOR_WEIGHT = 5
const NEIGHBORS = 6

/**
 * Sounds that people of any language make. A line that consists of nothing else
 * has no language.
 */
const SOUNDS = /^(?:a+h*|o+h*|u+h*|e+h*|ä+h*|ö+h*|e+c*h+|u+f+|u+e+|h+m*|m+h*|ä+h*m+|e+h*m+|u+h*m+|h+[aeiu]+h*|p?s+c*h+t*|p+s+t+|p+f+|b+r+|h+m+p*f*|m+p+f+|a+u+|a+u+a+|l+a+|z+|r+|f+|s+|hoppla|haha\w*|hihi\w*|kring|klick)$/

/** Numerals and sung notes look like words, but do not belong to a language */
const NUMERAL = /\b[IVXL]{2,}\b/g
const NOTES = /^(?:(?:do|re|mi|fa|sol|la|si|ti)\b[^\p{L}]*){4,}$/iu

/**
 * Splits a line into words. Apostrophes stay with their word, and connected
 * words are cut after the apostrophe, which turns into a ~: l'acqua becomes
 * `l~` and `acqua` (see also language-words.ts).
 *
 * @param   {string}    line  The line
 *
 * @return  {string[]}        The lowercase words
 */
export function getWords (line: string): string[] {
  const words: string[] = []
  const text = line.replace(/[’‘ʼ`´]/g, "'").normalize('NFC').toLowerCase()
  for (const match of text.matchAll(/'?[\p{L}\p{M}]+(?:'[\p{L}\p{M}]+)*'?/gu)) {
    const [ , before, inner, after ] = /^('?)(.+?)('?)$/.exec(match[0]) ?? []
    const parts = inner.split("'")
    for (let i = 0; i < parts.length; i++) {
      words.push((i === 0 ? before : '') + parts[i] + (i < parts.length - 1 ? '~' : after))
    }
  }
  return words
}

const wordLists = new Map<Language, Set<string>>()
const letterModels = new Map<Language, Map<string, number>>()
const ANY_OTHER = '' // Stands for all trigrams that a model does not know

/** Returns all sequences of three letters in a word, including its ends */
function getTrigrams (word: string): string[] {
  const padded = `^${word.replace(/['~]/g, '')}$`
  return Array.from({ length: Math.max(0, padded.length - 2) }, (_, i) => padded.slice(i, i + 3))
}

for (const language of LANGUAGES) {
  const words = new Set(WORDS[language].trim().split(/\s+/))
  wordLists.set(language, words)

  if (language in PARENTS) {
    continue // Dialects are judged by the letters of their language
  }

  const counts = new Map<string, number>()
  let total = 0
  for (const word of words) {
    for (const trigram of getTrigrams(word)) {
      counts.set(trigram, (counts.get(trigram) ?? 0) + 1)
      total++
    }
  }
  const model = new Map([...counts].map(([ trigram, count ]) => [ trigram, Math.log((count + 0.1) / total) ]))
  model.set(ANY_OTHER, Math.log(0.1 / total))
  letterModels.set(language, model)
}

/**
 * Judges a word by its letters.
 *
 * @param   {string}  word  The word
 *
 * @return  {Map}           How much more (or less) likely the letters are in
 *                          each language than on average, within a limit.
 */
function scoreLetters (word: string): Map<Language, number> {
  const trigrams = getTrigrams(word)
  const scores = new Map<Language, number>()
  for (const [ language, model ] of letterModels) {
    const other = model.get(ANY_OTHER) ?? 0
    const sum = trigrams.reduce((sum, trigram) => sum + (model.get(trigram) ?? other), 0)
    scores.set(language, sum / Math.sqrt(trigrams.length))
  }
  const mean = [...scores.values()].reduce((a, b) => a + b, 0) / scores.size
  for (const [ language, score ] of scores) {
    scores.set(language, Math.max(-MAX_LETTER_SCORE, Math.min(MAX_LETTER_SCORE, score - mean)))
  }
  return scores
}

export interface Evidence {
  /** The most likely language, judging by this line alone */
  language: Language
  /** Whether this line alone is enough to tell */
  isClear: boolean
  /** The score of each language family's best member */
  families: Map<Language, { language: Language, score: number }>
}

/**
 * Collects what a line on its own tells about its language.
 *
 * @param   {string}    line         The line, in its original language
 * @param   {string}    translation  Its translation, if there is one. Names are
 *                                   recognized by being in both.
 *
 * @return  {Evidence}               The evidence, or null if the line contains
 *                                   nothing but names and sounds
 */
export function getEvidence (line: string, translation?: string): Evidence|null {
  const capitalized = (text: string): string[] => text.match(/\p{Lu}[\p{L}\p{M}]+/gu) ?? []
  const isKnown = (word: string): boolean => LANGUAGES.some(language => wordLists.get(language)?.has(word) === true)
  const translated = capitalized(translation ?? '')
  const isName = (word: string): boolean => {
    if (translation === undefined) {
      return !isKnown(word.toLowerCase())
    }
    // In southern Italy, names get shorter when they are called: Carmela turns
    // into Carmè. The translation may have the full name.
    const isShortened = /[àèéìòù]$/.test(word)
    return translated.some(other => other === word || (isShortened && other.startsWith(word.slice(0, 2))))
  }
  const names = new Set(capitalized(line).filter(isName).map(word => word.toLowerCase()))

  const allWords = NOTES.test(line)
    ? []
    : [...new Set(getWords(line.replace(NUMERAL, ' ')))].filter(word => !SOUNDS.test(word))
  let words = allWords.filter(word => !names.has(word.replace(/['~]/g, '')))
  if (words.length === 0) {
    // Not every such line is a name: The translation may also keep a "Ciao!"
    words = allWords.filter(isKnown)
  }

  if (words.every(word => word.length === 1)) {
    return null
  }

  const scores = new Map<Language, number>(LANGUAGES.map(language => [ language, 0 ]))
  for (const word of words) {
    const letters = isKnown(word) ? undefined : scoreLetters(word)
    for (const language of LANGUAGES) {
      const parent = PARENTS[language]
      let score = OTHER_WORD + (letters?.get(parent ?? language) ?? 0)
      if (wordLists.get(language)?.has(word) === true) {
        score = COMMON_WORD
      } else if (parent !== undefined && wordLists.get(parent)?.has(word) === true) {
        score = SHARED_WORD
      }
      scores.set(language, (scores.get(language) ?? 0) + score)
    }
  }

  const handicaps = translation !== undefined ? HANDICAPS : UNTRANSLATED_HANDICAPS
  const families: Evidence['families'] = new Map()
  for (const language of LANGUAGES) {
    const score = (scores.get(language) ?? 0) - (handicaps[familyOf(language)] ?? 0)
    const best = families.get(familyOf(language))
    if (best === undefined || score > best.score) {
      families.set(familyOf(language), { language, score })
    }
  }

  const [ first, second ] = [...families.values()].sort((a, b) => b.score - a.score)
  // Letters alone are never enough
  const isClear = words.some(isKnown) && first.score - second.score >= CLEAR_LEAD
  return { language: first.language, isClear, families }
}

/**
 * Determines the language of a line in its context.
 *
 * @param   {Array}     evidence  The evidence of this line and the lines around
 * @param   {number}    index     The index of the line in this list
 *
 * @return  {Language}            The language, or null if it does not have one
 */
export function detectLanguage (evidence: Array<Evidence|null>, index: number): Language|null {
  const line = evidence[index]
  if (line === null || line.isClear) {
    return line?.language ?? null
  }

  // Which languages are being spoken around this line? The closer, the better.
  // If there is nothing around, or in doubt, the line is German.
  const around = new Map<Language, number>([[ 'de', 0.5 ]])
  let total = 0.5
  for (let distance = 1; distance <= NEIGHBORS; distance++) {
    for (const neighbor of [ evidence[index - distance], evidence[index + distance] ]) {
      if (neighbor?.isClear === true) {
        const family = familyOf(neighbor.language)
        around.set(family, (around.get(family) ?? 0) + 1 / distance)
        total += 1 / distance
      }
    }
  }

  let best = line.language
  let bestScore = -Infinity
  for (const [ family, { language, score }] of line.families) {
    const inContext = score + NEIGHBOR_WEIGHT * (around.get(family) ?? 0) / total
    if (inContext > bestScore) {
      best = language
      bestScore = inContext
    }
  }

  return best
}
