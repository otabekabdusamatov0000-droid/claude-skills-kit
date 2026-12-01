import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, CircleDashed, FileCheck2, FileWarning, MessageSquareText, MessageSquareWarning, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import type { Band } from '../data/schema'
import { docById } from '../data/schema'
import type { Answer, Tlm } from '../api/types'
import { bandState, checkItem, docDone } from '../lib/rules'
import { ItemInput } from './ItemInput'
import { cx } from './ui'

type Props = {
  band: Band
  tlm: Tlm
  onAnswer?: (itemId: string, a: Answer | undefined) => void
  onNote?: (text: string) => void
  /** Vazirlik ko'rinishi: qayta yuborilgan bandni belgilash. */
  showResubmitted?: boolean
  readOnly?: boolean
  docsLink?: string
  footer?: React.ReactNode
}

export function BandCard({ band, tlm, onAnswer, onNote, readOnly, docsLink, footer, showResubmitted }: Props) {
  const st = bandState(band, tlm)
  const review = tlm.reviews[band.n]
  const returned = review?.status === 'qaytarildi'
  const note = tlm.notes?.[band.n] ?? ''
  const negative = band.items.some((i) => ['yoq', 'na'].includes(String(tlm.answers[i.id]?.value)))
  const [noteOpen, setNoteOpen] = useState(false)
  const resub = showResubmitted && tlm.resubmitted?.includes(band.n) && !review
  return (
    <article id={`band-${band.n}`} className={cx('scroll-mt-24 rounded-lg border bg-surface', returned ? 'border-bad' : 'border-line')}>
      <header className="flex items-start gap-3 border-b border-line px-4 py-3">
        <span className="num mt-0.5 shrink-0 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-muted">{band.n}</span>
        <div className="min-w-0 flex-1">
          {band.title && <h3 className="text-[15px] font-bold leading-snug">{band.title}</h3>}
          {!band.title && band.items.length === 1 && <h3 id={`q-${band.items[0].id}-label`} className="text-[15px] font-bold leading-snug">{band.items[0].text}</h3>}
          {!band.title && band.items.length > 1 && <h3 className="text-[15px] font-bold leading-snug">{band.items[0].text}</h3>}
          {band.optional && <span className="text-xs text-muted">Ixtiyoriy</span>}
          {resub && <span className="mt-1 inline-flex items-center gap-1 rounded bg-warn-soft px-1.5 py-0.5 text-xs font-semibold text-warn"><RefreshCw size={12} /> Qayta yuborilgan</span>}
        </div>
        <span className="shrink-0" title={st.complete ? 'To‘ldirilgan' : 'To‘ldirilmagan'}>
          {st.failed ? <AlertTriangle size={18} className="text-bad" /> : st.complete ? <CheckCircle2 size={18} className="text-ok" /> : <CircleDashed size={18} className="text-muted" />}
        </span>
      </header>

      {returned && (
        <div className="flex gap-2 border-b border-line bg-bad-soft px-4 py-2.5 text-sm text-bad">
          <MessageSquareWarning size={16} className="mt-0.5 shrink-0" />
          <p><b>Vazirlik izohi:</b> {review.comment}</p>
        </div>
      )}

      <div className="flex flex-col divide-y divide-line">
        {band.items.map((it, idx) => {
          const showText = band.title || band.items.length > 1
          const chk = checkItem(it, tlm.answers[it.id], tlm.profile, band.optional)
          return (
            <div key={it.id} className="flex flex-col gap-2 px-4 py-3">
              {showText && (idx > 0 || band.title) && <p id={`q-${it.id}-label`} className="text-sm">{it.text}</p>}
              <div className="flex flex-wrap items-center gap-3">
                <ItemInput item={it} answer={tlm.answers[it.id]} profile={tlm.profile} readOnly={readOnly} onChange={(a) => onAnswer?.(it.id, a)} />
                {chk === 'fail' && <span className="rounded bg-bad-soft px-1.5 py-0.5 text-xs font-semibold text-bad">Talabga mos emas</span>}
                {chk === 'ok' && it.input.kind === 'number' && <span className="rounded bg-ok-soft px-1.5 py-0.5 text-xs font-semibold text-ok">Talabga mos</span>}
              </div>
            </div>
          )
        })}
      </div>

      {(note || (!readOnly && onNote)) && (
        <div className="border-t border-line px-4 py-2.5">
          {readOnly ? (
            <p className="flex gap-2 text-sm"><MessageSquareText size={15} className="mt-0.5 shrink-0 text-muted" /><span><span className="text-muted">TLM izohi:</span> {note}</span></p>
          ) : negative || noteOpen || note ? (
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-xs text-muted">{negative ? 'Sababini qisqacha yozing (masalan, qachon bartaraf etiladi)' : 'Izoh'}</span>
              <textarea id={`note-${band.n}`} rows={2} value={note} onChange={(e) => onNote?.(e.target.value)}
                className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent" />
            </label>
          ) : (
            <button type="button" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent" onClick={() => setNoteOpen(true)}>
              <MessageSquareText size={14} /> Izoh qo‘shish
            </button>
          )}
        </div>
      )}

      <footer className="flex flex-col gap-2 border-t border-line bg-surface-2/50 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Tasdiqlovchi hujjatlar</p>
        <ul className="flex flex-wrap gap-1.5">
          {band.docIds.map((d) => {
            const done = docDone(tlm, d)
            const label = docById.get(d)?.title ?? d
            const chip = (
              <span className={cx('inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-xs', done ? 'border-ok/40 bg-ok-soft text-ok' : 'border-line bg-surface text-fg')}>
                {done ? <FileCheck2 size={13} className="shrink-0" /> : <FileWarning size={13} className="shrink-0 text-warn" />}
                <span className="min-w-0 truncate">{label}</span>
              </span>
            )
            return <li key={d} className="max-w-full">{docsLink ? <Link to={`${docsLink}?doc=${d}`}>{chip}</Link> : chip}</li>
          })}
        </ul>
        {footer}
      </footer>
    </article>
  )
}
