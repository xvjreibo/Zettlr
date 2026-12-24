/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Extension that shows in which language a line is spoken
 * CVM-Role:        Extension
 * Maintainer:      Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This extension writes the language of each line of dialogue
 *                  into the margin, except for German ones.
 *
 * END HEADER
 */

import { Prec, RangeSet, type Extension, type Range } from '@codemirror/state'
import { EditorView, gutter, GutterMarker, ViewPlugin, type ViewUpdate } from '@codemirror/view'
import { trans } from '@common/i18n-renderer'
import { detectLanguage, getEvidence, type Evidence, type Language } from './detect-language'
import { findSpokenLines, type SpokenLine } from './spoken-lines'

/**
 * How many lines to look at before and after the visible ones, since the lines
 * around a line of dialogue can matter for its language
 */
const CONTEXT = 40

/** Returns how a language should be called, or null if it is not shown */
function getLabel (language: Language|null): string|null {
  switch (language) {
    case 'fr': return trans('French')
    case 'it': return trans('Italian')
    case 'en': return trans('English')
    case 'nl': return trans('Dutch')
    case 'sv': return trans('Swedish')
    case 'la': return trans('Latin')
    case 'nap': return trans('Neapolitan')
    case 'vec': return trans('Venetian')
    // The word list covers both Bavaria and Austria, so do not be too specific
    case 'bar': return trans('Dialect')
    default: return null
  }
}

class LanguageMarker extends GutterMarker {
  constructor (private readonly label: string) {
    super()
  }

  eq (other: LanguageMarker): boolean {
    return other.label === this.label
  }

  toDOM (): Node {
    const span = document.createElement('span')
    span.textContent = this.label
    return span
  }
}

/** What each line tells about its language only depends on its text */
const evidenceCache = new Map<string, Evidence|null>()

function getCachedEvidence ({ original, translation }: SpokenLine): Evidence|null {
  const key = `${original}\n${translation ?? ''}`
  let evidence = evidenceCache.get(key)
  if (evidence === undefined) {
    if (evidenceCache.size > 5000) {
      evidenceCache.clear()
    }
    evidence = getEvidence(original, translation)
    evidenceCache.set(key, evidence)
  }
  return evidence
}

/** Creates the markers for all visible lines of dialogue */
function getMarkers (view: EditorView): RangeSet<GutterMarker> {
  const { doc } = view.state
  const markers: Array<Range<GutterMarker>> = []

  for (const { from, to } of view.visibleRanges) {
    const lines = findSpokenLines(doc, doc.lineAt(from).number - CONTEXT, doc.lineAt(to).number + CONTEXT)
    const evidence = lines.map(getCachedEvidence)
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].to < from || lines[i].from > to) {
        continue // Only here for context
      }

      const label = getLabel(detectLanguage(evidence, i))
      if (label !== null && markers.at(-1)?.from !== lines[i].from) {
        markers.push(new LanguageMarker(label).range(lines[i].from))
      }
    }
  }

  return RangeSet.of(markers)
}

const languageMarkers = ViewPlugin.fromClass(class {
  markers: RangeSet<GutterMarker>

  constructor (view: EditorView) {
    this.markers = getMarkers(view)
  }

  update (update: ViewUpdate): void {
    if (update.docChanged || update.viewportChanged) {
      this.markers = getMarkers(update.view)
    }
  }
})

export const languageGutter: Extension[] = [
  Prec.high(languageMarkers), // Must be up to date before the gutter is
  // The names stand right beside the text, and reach into the margin across the
  // other gutters, which are empty next to dialogue. This way, the text does not
  // have to move for them.
  Prec.lowest(gutter({
    class: 'cm-language-gutter',
    markers: view => view.plugin(languageMarkers)?.markers ?? RangeSet.empty
  })),
  EditorView.baseTheme({
    '.cm-gutter.cm-language-gutter': {
      width: '0',
      overflow: 'visible',
      pointerEvents: 'none'
    },
    '.cm-language-gutter .cm-gutterElement': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'baseline',
      fontFamily: 'var(--zettlr-editor-font)'
    },
    // An empty bit of regular text, so that the smaller names share its baseline
    '.cm-language-gutter .cm-gutterElement::before': {
      content: '"\\200b"'
    },
    '.cm-language-gutter .cm-gutterElement span': {
      fontSize: '70%',
      whiteSpace: 'nowrap',
      paddingRight: '10px',
      opacity: '0.7'
    }
  })
]
