/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Reading view
 * CVM-Role:        Extension
 * Maintainer:      Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     The reading view makes documents with bilingual dialogue
 *                  read like a book: It shows the translated lines only, names
 *                  the language they are spoken in, and closes up blank lines.
 *                  Clicking a line shows its original, and everything can be
 *                  edited as usual. Documents without such dialogue look the
 *                  same as before.
 *
 * END HEADER
 */

import { Compartment, EditorState, type Extension, type Range } from '@codemirror/state'
import { Decoration, EditorView, ViewPlugin, type DecorationSet, type ViewUpdate } from '@codemirror/view'
import { configField, configUpdateEffect, type EditorConfiguration } from '../util/configuration'
import { originals, originalsField } from './hide-originals'
import { languageGutter } from './language-gutter'

const thinLine = Decoration.line({ class: 'cm-thin-line' })

/**
 * Renders all visible blank lines thinner, if there is any dialogue. Only those
 * above headings remain as they are.
 */
function getThinLines (view: EditorView): DecorationSet {
  const { doc } = view.state
  if (view.state.field(originalsField).all.size === 0) {
    return Decoration.none
  }

  const ranges: Array<Range<Decoration>> = []
  for (const { from, to } of view.visibleRanges) {
    for (let pos = from; pos <= to;) {
      const line = doc.lineAt(pos)
      pos = line.to + 1

      if (line.text.trim() !== '' || ranges.at(-1)?.from === line.from) {
        continue
      }

      const isAboveHeading = line.number < doc.lines && /^\s*#+\s/.test(doc.line(line.number + 1).text)
      if (!isAboveHeading) {
        ranges.push(thinLine.range(line.from))
      }
    }
  }
  return Decoration.set(ranges)
}

const thinLines = ViewPlugin.fromClass(class {
  decorations: DecorationSet

  constructor (view: EditorView) {
    this.decorations = getThinLines(view)
  }

  update (update: ViewUpdate): void {
    if (update.docChanged || update.viewportChanged) {
      this.decorations = getThinLines(update.view)
    }
  }
}, {
  decorations: v => v.decorations
})

const readingViewExtensions: Extension[] = [
  originals,
  thinLines,
  languageGutter,
  EditorView.baseTheme({
    '.cm-line.cm-thin-line': { lineHeight: '0.45' }
  })
]

const readingViewCompartment = new Compartment()

/**
 * Turns the reading view on or off whenever the corresponding setting changes
 */
const readingViewSwitcher = EditorState.transactionExtender.from(configField, config => transaction => {
  for (const effect of transaction.effects) {
    if (effect.is(configUpdateEffect)) {
      const { readingView } = effect.value
      if (readingView !== undefined && readingView !== config.readingView) {
        return { effects: readingViewCompartment.reconfigure(readingView ? readingViewExtensions : []) }
      }
    }
  }

  return null
})

/**
 * Provides the reading view.
 *
 * @param   {EditorConfiguration}  config  The initial configuration
 *
 * @return  {Extension}                    The extension
 */
export function readingView (config: EditorConfiguration): Extension {
  return [
    readingViewSwitcher,
    readingViewCompartment.of(config.readingView ? readingViewExtensions : [])
  ]
}
