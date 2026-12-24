/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Extension that hides the originals of translated dialogue
 * CVM-Role:        Extension
 * Maintainer:      Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This extension leaves only the translation of each line of
 *                  dialogue visible (see spoken-lines.ts). The original comes
 *                  back while the cursor is in the line, for example after a
 *                  click. The document itself never changes.
 *
 * END HEADER
 */

import { StateField, type EditorState, type Range, type Text } from '@codemirror/state'
import { Decoration, EditorView, ViewPlugin, type DecorationSet, type ViewUpdate } from '@codemirror/view'
import { findSpokenLines, isTranslated, translatedLineAt } from './spoken-lines'

/**
 * CodeMirror treats every hidden stretch of 20 or more characters as a gap in
 * the visible text, and the syntax highlighting then starts over after each
 * one. In long documents, this makes typing noticeably slower. Thus, originals
 * are hidden in shorter stretches.
 */
const MAX_HIDDEN_STRETCH = 19

const hidden = Decoration.replace({})

/** Hides all originals (including their line breaks) in a range of lines */
function hideOriginals (doc: Text, first?: number, last?: number): Array<Range<Decoration>> {
  const ranges: Array<Range<Decoration>> = []
  for (const line of findSpokenLines(doc, first, last).filter(isTranslated)) {
    for (let pos = line.from; pos < line.translationFrom; pos += MAX_HIDDEN_STRETCH) {
      ranges.push(hidden.range(pos, Math.min(pos + MAX_HIDDEN_STRETCH, line.translationFrom)))
    }
  }
  return ranges
}

/** Removes the ranges that hide the original of the line that contains the cursor */
function showOriginalsAtCursor (originals: DecorationSet, state: EditorState): DecorationSet {
  for (const { from, to } of state.selection.ranges) {
    const line = translatedLineAt(state.doc, from)
    if (line !== null && to <= line.to) {
      originals = originals.update({
        filterFrom: line.from,
        filterTo: line.translationFrom,
        filter: (from, to) => to <= line.from || from >= line.translationFrom
      })
    }
  }
  return originals
}

interface Originals {
  /** The ranges that hide all originals in the document */
  all: DecorationSet
  /** The same, except for lines that contain a cursor */
  hidden: DecorationSet
}

export const originalsField = StateField.define<Originals>({
  create (state) {
    const all = Decoration.set(hideOriginals(state.doc))
    return { all, hidden: showOriginalsAtCursor(all, state) }
  },
  update (value, transaction) {
    if (!transaction.docChanged && transaction.selection === undefined) {
      return value
    }

    let all = value.all
    if (transaction.docChanged) {
      const { newDoc: doc } = transaction
      all = all.map(transaction.changes)
      transaction.changes.iterChangedRanges((_fromA, _toA, from, to) => {
        // A change can affect the dialogue up to three lines around it
        let first = Math.max(1, doc.lineAt(from).number - 3)
        const last = Math.min(doc.lines, doc.lineAt(to).number + 3)
        // Do not start in the middle of a translated line
        const line = translatedLineAt(doc, doc.line(first).from)
        first = line === null ? first : doc.lineAt(line.from).number

        const start = doc.line(first).from
        const end = doc.line(last).to
        all = all.update({
          filterFrom: start,
          filterTo: end,
          filter: (from, to) => to <= start || from > end,
          add: hideOriginals(doc, first, last),
          sort: true
        })
      })
    }

    return { all, hidden: showOriginalsAtCursor(all, transaction.state) }
  },
  // NOTE: These cannot come from a view plugin, because they hide line breaks
  provide: field => EditorView.decorations.from(field, value => value.hidden)
})

/**
 * Measures how far below the topmost visible line a position is.
 *
 * @param   {EditorView}  view     The view
 * @param   {number}      pos      The position
 * @param   {number}      topLine  The start of the topmost visible line
 *
 * @return  {number}               The distance, in pixels
 */
function getOffset (view: EditorView, pos: number, topLine: number): number {
  const top = view.coordsAtPos(pos)?.top ?? 0
  return top - view.documentTop - view.lineBlockAt(topLine).top
}

/**
 * When an original appears above the line one has just clicked, or disappears
 * further up, the clicked line should not move away from the mouse. CodeMirror
 * itself keeps the topmost visible line in place, so this only has to account
 * for what changes between the two.
 */
const keepClickedLineInPlace = ViewPlugin.fromClass(class {
  clicked: { pos: number, topLine: number, offset: number }|null = null

  update (update: ViewUpdate): void {
    const { clicked } = this
    const { startState, state, view } = update
    if (clicked === null || startState.field(originalsField, false)?.hidden === state.field(originalsField).hidden) {
      return
    }

    this.clicked = null
    if (!update.docChanged) {
      view.requestMeasure({
        read: view => getOffset(view, clicked.pos, clicked.topLine) - clicked.offset,
        write: (distance, view) => { view.scrollDOM.scrollTop += distance }
      })
    }
  }
}, {
  eventHandlers: {
    mousedown (event, view) {
      const pos = view.posAtCoords({ x: event.clientX, y: event.clientY })
      if (pos !== null) {
        const top = view.scrollDOM.getBoundingClientRect().top - view.documentTop
        const topLine = view.lineBlockAtHeight(top).from
        this.clicked = { pos, topLine, offset: getOffset(view, pos, topLine) }
      }
    },
    mouseup () {
      this.clicked = null
    }
  }
})

export const originals = [ originalsField, keepClickedLineInPlace ]
