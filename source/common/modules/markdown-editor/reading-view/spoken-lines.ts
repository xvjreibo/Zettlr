/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Functions to find dialogue
 * CVM-Role:        Utility
 * Maintainer:      Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This file contains functions that find the lines of dialogue
 *                  in a document. Dialogue stands by itself between blank
 *                  lines, and each line is written twice, once in the language
 *                  it is spoken in, and once translated:
 *
 *                    _Der Zug fährt um acht._
 *                    _The train leaves at eight._
 *
 *                  If a line is only there once, it needs no translation.
 *
 * END HEADER
 */

import type { Text } from '@codemirror/state'

export interface SpokenLine {
  /** Where the line starts */
  from: number
  /** Where its translation starts, or null if there is none */
  translationFrom: number|null
  /** Where the line, including its translation, ends */
  to: number
  /** The text of the original line, without the underscores */
  original: string
  /** The text of the translation, without the underscores */
  translation: string|undefined
}

export interface TranslatedLine extends SpokenLine {
  translationFrom: number
  translation: string
}

const isBlank = (text: string|undefined): boolean => text === undefined || text.trim() === ''

/**
 * Returns the text of a line that contains nothing but emphasized text.
 *
 * @param   {string}            line  The line
 *
 * @return  {string|undefined}        The text without the underscores, or
 *                                    undefined if this is any other line
 */
function getEmphasizedText (line: string|undefined): string|undefined {
  const text = line?.trim() ?? ''
  if (!text.startsWith('_') || !text.endsWith('_')) {
    return undefined
  }

  const content = text.replace(/^_+|_+$/g, '')
  return isBlank(content) ? undefined : content
}

/**
 * Finds all lines of dialogue that begin within a range of lines.
 *
 * @param   {Text}          doc    The document
 * @param   {number}        first  The number of the first line
 * @param   {number}        last   The number of the last line
 *
 * @return  {SpokenLine[]}         The lines of dialogue, in order
 */
export function findSpokenLines (doc: Text, first = 1, last = doc.lines): SpokenLine[] {
  first = Math.max(1, first)
  last = Math.min(doc.lines, last)
  if (first > last) {
    return []
  }

  const spokenLines: SpokenLine[] = []

  // Always look at four lines at once: The one before, the line itself, its
  // possible translation, and the one after that.
  const start = Math.max(1, first - 1)
  const lines = doc.iterLines(start, Math.min(doc.lines, last + 2) + 1)
  const next = (): string|undefined => {
    const { done, value } = lines.next()
    return done ? undefined : value
  }

  let before = first === 1 ? undefined : next()
  let line = next()
  let after = next()
  let afterNext = next()
  let from = doc.line(first).from

  for (let number = first; number <= last && line !== undefined; number++) {
    const original = isBlank(before) ? getEmphasizedText(line) : undefined
    if (original !== undefined) {
      const translation = getEmphasizedText(after)
      if (translation !== undefined && after !== undefined && isBlank(afterNext)) {
        const translationFrom = from + line.length + 1
        spokenLines.push({ from, translationFrom, to: translationFrom + after.length, original, translation })
      } else if (isBlank(after)) {
        spokenLines.push({ from, translationFrom: null, to: from + line.length, original, translation: undefined })
      }
    }

    from += line.length + 1
    before = line
    line = after
    after = afterNext
    afterNext = next()
  }

  return spokenLines
}

/**
 * Returns the translated line of dialogue that contains the given position
 * (either in its original or in its translation).
 *
 * @param   {Text}                 doc  The document
 * @param   {number}               pos  The position
 *
 * @return  {TranslatedLine|null}       The line, or null if there is none
 */
export function translatedLineAt (doc: Text, pos: number): TranslatedLine|null {
  const { number } = doc.lineAt(pos)
  const line = findSpokenLines(doc, number - 1, number).find(line => line.from <= pos && line.to >= pos)
  return isTranslated(line) ? line : null
}

export function isTranslated (line: SpokenLine|undefined): line is TranslatedLine {
  return line !== undefined && line.translationFrom !== null
}
