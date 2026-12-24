/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Tests for the language detection of the reading view
 * CVM-Role:        TESTING
 * Maintainers:     Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This file tests that lines of dialogue are assigned to the
 *                  language they are spoken in.
 *
 * END HEADER
 */

import { deepStrictEqual, strictEqual } from 'assert'
import {
  detectLanguage,
  getEvidence,
  getWords,
  type Language
} from 'source/common/modules/markdown-editor/reading-view/detect-language'

/** Detects the languages of a conversation. Lines are [ original, translation ]. */
function detect (lines: Array<[ string, string? ]>): Array<Language|null> {
  const evidence = lines.map(([ original, translation ]) => getEvidence(original, translation))
  return lines.map((_, index) => detectLanguage(evidence, index))
}

const lines: Array<[ Language, string, string? ]> = [
  [ 'de', 'Der Zug fährt um acht.', 'The train leaves at eight.' ],
  [ 'fr', 'Le train part à huit heures.', 'The train leaves at eight.' ],
  [ 'it', 'Il treno parte alle otto.', 'The train leaves at eight.' ],
  [ 'nl', 'De trein vertrekt om acht uur.', 'The train leaves at eight.' ],
  [ 'sv', 'Tåget går klockan åtta.', 'The train leaves at eight.' ],
  [ 'la', 'Pater noster, qui es in caelis.', 'Our Father, who art in heaven.' ],
  [ 'nap', '\'O treno parte a ll\'otto, nun \'o saje?', 'The train leaves at eight, don\'t you know?' ],
  [ 'vec', 'El treno parte a le oto, cossa ti credi?', 'The train leaves at eight, what do you think?' ],
  [ 'bar', 'Des is da letzte Zug, mir ham koan andern.', 'That\'s the last train, we don\'t have another.' ],
  [ 'en', 'The train leaves at eight.' ]
]

describe('ReadingView#detectLanguage', function () {
  for (const [ language, original, translation ] of lines) {
    it(`should recognize "${original}"`, function () {
      strictEqual(detect([[ original, translation ]])[0], language)
    })
  }

  it('should let short lines follow the lines around them', function () {
    const french: [ string, string ] = [ 'Où est la gare, madame ?', 'Where is the station, madam?' ]
    const german: [ string, string ] = [ 'Wo ist denn der Bahnhof?', 'Where is the station?' ]
    const unclear: [ string, string ] = [ 'Pardon?', 'Excuse me?' ]
    strictEqual(detect([ french, unclear, french ])[1], 'fr')
    strictEqual(detect([ german, [ 'Da.', 'There.' ], german ])[1], 'de')
  })

  it('should not follow the lines around if the line itself is clear', function () {
    const italian: [ string, string ] = [ 'Dove andate questa sera?', 'Where are you going tonight?' ]
    deepStrictEqual(detect([ italian, [ 'Wann macht denn der Laden auf?', 'When does the shop open?' ], italian ]), [ 'it', 'de', 'it' ])
  })

  it('should not assign a language to names and sounds', function () {
    const italian: [ string, string ] = [ 'Dove andate questa sera?', 'Where are you going tonight?' ]
    for (const line of [[ 'Rosalba!', 'Rosalba!' ], [ 'Carmè!', 'Carmela!' ], [ 'Hm…', 'Hm…' ], [ '…', '…' ]] as Array<[ string, string ]>) {
      strictEqual(detect([ italian, line, italian ])[1], null)
    }
  })

  it('should recognize words that the translation keeps', function () {
    strictEqual(detect([[ 'Arrivederci!', 'Arrivederci!' ]])[0], 'it')
  })

  it('should only assume a dialect if the line itself contains it', function () {
    const neapolitan: [ string, string ] = [ 'Addò vaje cu chillu cappiello?', 'Where are you going with that hat?' ]
    deepStrictEqual(detect([ neapolitan, [ 'Al mercato.', 'To the market.' ], neapolitan ]), [ 'nap', 'it', 'nap' ])
  })
})

describe('ReadingView#getWords', function () {
  it('should cut connected words, but keep other apostrophes', function () {
    deepStrictEqual(getWords('L\'acqua, un po\' d\'’o vino.'), [ 'l~', 'acqua', 'un', 'po\'', 'd\'', '\'o', 'vino' ])
  })
})
