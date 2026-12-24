/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Tests for the visual indentation plugin
 * CVM-Role:        TESTING
 * Maintainers:     Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This file tests that the visual indentation only replaces
 *                  tabs, no matter where the document changes.
 *
 * END HEADER
 */

import { strictEqual } from 'assert'
import { EditorState } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { softwrapVisualIndent } from 'source/common/modules/markdown-editor/plugins/visual-indent'

/**
 * Creates an editor with a long list that is indented with tabs, and scrolls to
 * its end.
 */
function createView (): EditorView {
  // JSDOM does not provide requestAnimationFrame, which the view requires
  const win = window as unknown as Record<string, unknown>
  win.requestAnimationFrame ??= (cb: () => void) => setTimeout(cb, 0)
  win.cancelAnimationFrame ??= (id: number) => { clearTimeout(id) }

  const doc = 'Title\n' + '- One\n\t- Two\n\t\t- Three\n'.repeat(500)
  const view = new EditorView({ state: EditorState.create({ doc, extensions: softwrapVisualIndent }) })
  view.dispatch({ effects: EditorView.scrollIntoView(doc.length) })
  return view
}

/** Asserts that every tab in the viewport is replaced, and nothing else */
function assertOnlyTabsAreReplaced (view: EditorView): void {
  const { doc } = view.state
  const { from, to } = view.viewport
  let replaced = ''
  view.plugin(softwrapVisualIndent)?.tabDecorations.between(from, to, (from, to) => {
    replaced += doc.sliceString(from, to)
  })
  strictEqual(replaced, doc.sliceString(from, to).replace(/[^\t]/g, ''))
}

describe('MarkdownEditor#softwrapVisualIndent', function () {
  it('should replace the tabs in the viewport', function () {
    const view = createView()
    strictEqual(view.viewport.from > 1000, true)
    assertOnlyTabsAreReplaced(view)
    view.destroy()
  })

  it('should keep replacing the tabs if the document changes outside the viewport', function () {
    const view = createView()
    view.dispatch({ changes: { from: 0, to: 5, insert: 'A longer title' } })
    assertOnlyTabsAreReplaced(view)
    view.dispatch({ changes: { from: 0, to: 14 } })
    assertOnlyTabsAreReplaced(view)
    view.destroy()
  })

  it('should keep replacing the tabs if the document changes inside the viewport', function () {
    const view = createView()
    view.dispatch({ changes: { from: view.state.doc.length, insert: '\t- Four' } })
    assertOnlyTabsAreReplaced(view)
    view.dispatch({ changes: { from: view.viewport.from, insert: 'Text\n' } })
    assertOnlyTabsAreReplaced(view)
    view.destroy()
  })
})
