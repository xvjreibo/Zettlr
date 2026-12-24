/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Tests for the reading view
 * CVM-Role:        TESTING
 * Maintainers:     Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This file tests that the reading view finds the dialogue in
 *                  a document, and that it hides the originals, and nothing
 *                  else, without changing the document.
 *
 * END HEADER
 */

import { deepStrictEqual, strictEqual } from 'assert'
import { EditorState, Text } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { originalsField } from 'source/common/modules/markdown-editor/reading-view/hide-originals'
import { findSpokenLines } from 'source/common/modules/markdown-editor/reading-view/spoken-lines'
import { readingView } from 'source/common/modules/markdown-editor/reading-view'
import {
  configField,
  configUpdateEffect,
  getDefaultConfig
} from 'source/common/modules/markdown-editor/util/configuration'

const doc = `\
# A Trip

They stood on the platform.

_Der Zug fährt um acht. Hast du die Fahrkarten?_
_The train leaves at eight. Do you have the tickets?_

_Le train part à huit heures, monsieur._
_The train leaves at eight, sir._

_All aboard!_

She waved. _Not now_, she thought.

_The last line_
of a paragraph.

## The Way Back

The end.`

/** Creates an editor with the document in the reading view */
function createView (doc: string, isActive = true): EditorView {
  // JSDOM does not provide requestAnimationFrame, which the view requires
  const win = window as unknown as Record<string, unknown>
  win.requestAnimationFrame ??= (cb: () => void) => setTimeout(cb, 0)
  win.cancelAnimationFrame ??= (id: number) => { clearTimeout(id) }

  const config = { ...getDefaultConfig(), readingView: isActive }
  return new EditorView({
    state: EditorState.create({ doc, extensions: [ configField.init(() => config), readingView(config) ] })
  })
}

const visibleLines = (view: EditorView): string[] => {
  return [...view.contentDOM.querySelectorAll('.cm-line')].map(line => line.textContent ?? '').filter(text => text !== '')
}

const original = '_Der Zug fährt um acht. Hast du die Fahrkarten?_'
const translation = '_The train leaves at eight. Do you have the tickets?_'

describe('ReadingView#findSpokenLines', function () {
  it('should find lines with and without a translation, and nothing else', function () {
    const lines = findSpokenLines(Text.of(doc.split('\n')))
    deepStrictEqual(lines.map(line => [ line.original, line.translation ]), [
      [ 'Der Zug fährt um acht. Hast du die Fahrkarten?', 'The train leaves at eight. Do you have the tickets?' ],
      [ 'Le train part à huit heures, monsieur.', 'The train leaves at eight, sir.' ],
      [ 'All aboard!', undefined ]
    ])
    strictEqual(doc.slice(lines[0].from, lines[0].to), original + '\n' + translation)
    strictEqual(doc.slice(lines[0].translationFrom ?? 0, lines[0].to), translation)
  })

  it('should not find blocks of more than two lines, or rules', function () {
    const text = Text.of([ '_Eins_', '_Zwei_', '_Drei_', '', '___', '', '_Vier_', '_Four_' ])
    deepStrictEqual(findSpokenLines(text).map(line => line.original), ['Vier'])
  })

  it('should respect the range', function () {
    const text = Text.of(doc.split('\n'))
    strictEqual(findSpokenLines(text, 5, 5).length, 1)
    strictEqual(findSpokenLines(text, 6, 7).length, 0)
    strictEqual(findSpokenLines(text, -10, 1000).length, 3)
  })
})

describe('ReadingView', function () {
  it('should only hide the originals', function () {
    const view = createView(doc)
    const expected = doc.split('\n').filter(line => line !== '' && line !== original && !line.startsWith('_Le train'))
    deepStrictEqual(visibleLines(view), expected)
    strictEqual(view.state.doc.toString(), doc)
    view.destroy()
  })

  it('should show the original while the cursor is in the line', function () {
    const view = createView(doc)
    view.dispatch({ selection: { anchor: doc.indexOf('the tickets') } })
    deepStrictEqual(visibleLines(view).filter(line => line.includes('Fahrkarten')), [original])
    view.dispatch({ selection: { anchor: doc.indexOf('She waved') } })
    deepStrictEqual(visibleLines(view).filter(line => line.includes('Fahrkarten')), [])
    view.destroy()
  })

  it('should name the languages, except for German', function () {
    const view = createView(doc)
    const names = [...view.dom.querySelectorAll('.cm-language-gutter .cm-gutterElement span')].map(e => e.textContent)
    deepStrictEqual(names, [ 'French', 'English' ])
    view.destroy()
  })

  it('should not do anything unless it is active', function () {
    const view = createView(doc, false)
    const all = doc.split('\n').filter(line => line !== '')
    deepStrictEqual(visibleLines(view), all)
    view.dispatch({ effects: configUpdateEffect.of({ readingView: true }) })
    strictEqual(visibleLines(view).length, all.length - 2)
    view.dispatch({ effects: configUpdateEffect.of({ readingView: false }) })
    deepStrictEqual(visibleLines(view), all)
    strictEqual(view.dom.querySelector('.cm-language-gutter'), null)
    view.destroy()
  })

  it('should not close up blank lines in documents without dialogue', function () {
    const view = createView('One\n\nTwo')
    strictEqual(view.contentDOM.querySelectorAll('.cm-thin-line').length, 0)
    view.destroy()
  })

  it('should stay up to date during edits', function () {
    // After each change, compare the ranges with those from a fresh start
    const getRanges = (state: EditorState): string[] => {
      const ranges: string[] = []
      state.field(originalsField).all.between(0, state.doc.length, (from, to) => { ranges.push(`${from}-${to}`) })
      return ranges
    }

    const snippets = [ '\n', '\n\n', '_', '_Ja._\n_Yes._', '\n\n_Nein, danke schön._\n_No, thank you very much._\n\n', 'x', '# ' ]
    let seed = 1
    const random = (max: number): number => {
      seed = (seed * 16807) % 2147483647
      return seed % max
    }

    let state = EditorState.create({ doc: doc + '\n\n' + doc, extensions: originalsField })
    for (let i = 0; i < 600; i++) {
      const from = random(state.doc.length + 1)
      const to = Math.min(state.doc.length, from + (random(3) === 0 ? random(60) : 0))
      const insert = random(4) === 0 ? '' : snippets[random(snippets.length)]
      state = state.update({ changes: { from, to, insert } }).state
      deepStrictEqual(getRanges(state), getRanges(EditorState.create({ doc: state.doc, extensions: originalsField })))
    }
  })
})
