import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Copy, CornerUpLeft, FileText } from 'lucide-react'
import { anketa, docById } from '../../data/schema'
import type { Band } from '../../data/schema'
import type { Tlm } from '../../api/types'
import { useTlm } from '../../lib/useTlm'
import { BandCard } from '../../components/BandCard'
import { DemoBanner, TopBar } from '../../components/TopBar'
import { Bar, btn, Card, cx, fmtDate, fmtSize, StatusPill } from '../../components/ui'
import { progress, requiredDocIds, visibleSections } from '../../lib/rules'
import { inviteLink } from '../../lib/invite'

export function AdminReview() {
  const { id } = useParams()
  const { tlm, loading, update } = useTlm(id)
  const [tab, setTab] = useState<'anketa' | 'hujjatlar'>('anketa')
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState(false)
  if (loading) return <div className="p-8 text-muted">Yuklanmoqda…</div>
  if (!tlm) return <div className="p-8">TLM topilmadi.</div>

  const p = progress(tlm)
  const sections = visibleSections(tlm.profile)
  const bands = sections.flatMap((s) => s.bands)
  const reviewed = bands.filter((b) => tlm.reviews[b.n]).length
  const returned = bands.filter((b) => tlm.reviews[b.n]?.status === 'qaytarildi').length
  const canReview = ['yuborildi', 'tekshiruvda'].includes(tlm.status)
  const allReviewed = reviewed === bands.length && bands.length > 0

  const review = (n: number, status: 'qabul' | 'qaytarildi', comment?: string) =>
    update((t) => ({ ...t, status: t.status === 'yuborildi' ? 'tekshiruvda' : t.status, reviews: { ...t.reviews, [n]: { status, comment, at: new Date().toISOString() } } }))
  const acceptRest = () => update((t) => {
    const reviews = { ...t.reviews }
    bands.forEach((b) => { if (!reviews[b.n]) reviews[b.n] = { status: 'qabul', at: new Date().toISOString() } })
    return { ...t, status: 'tekshiruvda', reviews }
  })
  const finish = () => update((t) => ({ ...t, status: returned ? 'qaytarildi' : 'tasdiqlandi', reviewerNote: note.trim() || t.reviewerNote }))

  return (
    <div className="min-h-full">
      {tlm.isSample && <DemoBanner />}
      <TopBar home="/"><Link to="/vazirlik" className={btn.quiet}><ArrowLeft size={15} /> Barcha TLMlar</Link></TopBar>
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-start gap-3">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-extrabold">{tlm.name}</h1>
              <p className="num text-sm text-muted">STIR {tlm.stir} · {tlm.region}, {tlm.district} · {tlm.contact.person}, {tlm.contact.phone}</p>
            </div>
            <StatusPill status={tlm.status} />
          </div>

          <div role="tablist" className="flex gap-1 border-b border-line">
            {(['anketa', 'hujjatlar'] as const).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}
                className={cx('-mb-px border-b-2 px-3 py-2 text-sm font-semibold', tab === k ? 'border-accent text-accent' : 'border-transparent text-muted hover:text-fg')}>
                {k === 'anketa' ? `Anketa (${bands.length} band)` : `Hujjatlar va suratlar (${p.docsDone}/${p.docs})`}
              </button>
            ))}
          </div>

          {!tlm.profile.type && (
            <Card className="flex flex-col gap-2 p-5">
              <p className="font-semibold">TLM hali anketani boshlamagan.</p>
              <p className="text-sm text-muted">Taklif havolasi:</p>
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <code className="min-w-0 flex-1 select-all break-all rounded-md bg-surface-2 px-2.5 py-1.5 font-mono text-xs">{inviteLink(tlm)}</code>
                <button type="button" className={btn.ghost} onClick={() => { navigator.clipboard?.writeText(inviteLink(tlm)).then(() => setCopied(true)).catch(() => setCopied(false)) }}>
                  <Copy size={14} /> {copied ? 'Nusxalandi' : 'Nusxalash'}
                </button>
              </div>
            </Card>
          )}

          {tab === 'anketa' && sections.map((s) => (
            <section key={s.id} className="flex flex-col gap-3">
              <h2 className="pt-2 text-lg font-bold">{s.title}</h2>
              {s.bands.map((b) => <ReviewBand key={b.n} band={b} tlm={tlm} canReview={canReview} onReview={review} />)}
            </section>
          ))}
          {tab === 'hujjatlar' && <DocsList tlm={tlm} />}
        </div>

        <aside className="flex flex-col gap-3 lg:sticky lg:top-20 lg:self-start">
          <Card className="flex flex-col gap-3 p-4">
            <h2 className="font-bold">Holat</h2>
            {[['To‘ldirilganlik', p.percent], ['Ko‘rib chiqilgan bandlar', bands.length ? Math.round((reviewed / bands.length) * 100) : 0]].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <div className="flex justify-between text-xs"><span className="text-muted">{k}</span><span className="num font-semibold">{v}%</span></div>
                <Bar value={Number(v)} />
              </div>
            ))}
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <div><dt className="text-xs text-muted">Muvofiqlik</dt><dd className="num font-semibold">{p.compliance ?? '—'}{p.compliance !== null && '%'}</dd></div>
              <div><dt className="text-xs text-muted">Mos emas</dt><dd className={cx('num font-semibold', p.failed > 0 && 'text-bad')}>{p.failed}</dd></div>
              <div><dt className="text-xs text-muted">Qaytarilgan</dt><dd className={cx('num font-semibold', returned > 0 && 'text-bad')}>{returned}</dd></div>
              <div><dt className="text-xs text-muted">Yuborilgan</dt><dd className="num font-semibold">{fmtDate(tlm.submittedAt)}</dd></div>
            </dl>
          </Card>
          {canReview && (
            <Card className="flex flex-col gap-3 p-4">
              <h2 className="font-bold">Tekshiruvni yakunlash</h2>
              {!allReviewed && <button type="button" className={btn.ghost} onClick={acceptRest}><Check size={15} /> Qolgan {bands.length - reviewed} bandni qabul qilish</button>}
              <textarea id="reviewer-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="TLMga umumiy izoh (ixtiyoriy)"
                className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent" />
              <button type="button" className={returned ? btn.ghost + ' border-bad text-bad' : btn.primary} disabled={!allReviewed} onClick={finish}>
                {returned ? <><CornerUpLeft size={15} /> {returned} ta band bilan qaytarish</> : <><Check size={15} /> Tasdiqlash</>}
              </button>
              {!allReviewed && <p className="text-xs text-muted">Avval barcha bandlarni ko‘rib chiqing.</p>}
            </Card>
          )}
          {!canReview && tlm.profile.type && (
            <p className="rounded-md bg-surface-2 px-3 py-2 text-sm text-muted">
              {tlm.status === 'qaytarildi' ? `TLMga ${returned} ta band bilan qaytarilgan. Qayta yuborilishi kutilmoqda.`
                : tlm.status === 'tasdiqlandi' ? 'Anketa tasdiqlangan. TLM reyestrga kiritishga tayyor.'
                : 'TLM anketani yuborgandan keyin tekshiruv boshlanadi.'}
            </p>
          )}
        </aside>
      </main>
    </div>
  )
}

function ReviewBand({ band, tlm, canReview, onReview }: { band: Band; tlm: Tlm; canReview: boolean; onReview: (n: number, s: 'qabul' | 'qaytarildi', c?: string) => void }) {
  const r = tlm.reviews[band.n]
  const [open, setOpen] = useState(false)
  const [comment, setComment] = useState(r?.comment ?? '')
  const footer = (
    <div className="flex flex-col gap-2 pt-1">
      <div className="flex flex-wrap items-center gap-2">
        {r?.status === 'qabul' && <span className="inline-flex items-center gap-1 rounded bg-ok-soft px-2 py-0.5 text-xs font-semibold text-ok"><Check size={13} /> Qabul qilindi</span>}
        {canReview && (
          <>
            <button type="button" className={cx(btn.ghost, 'py-1 text-xs')} onClick={() => { onReview(band.n, 'qabul'); setOpen(false) }}><Check size={14} /> Qabul</button>
            <button type="button" className={cx(btn.ghost, 'py-1 text-xs')} onClick={() => setOpen(!open)}><CornerUpLeft size={14} /> Izoh bilan qaytarish</button>
          </>
        )}
      </div>
      {open && canReview && (
        <div className="flex flex-col gap-2">
          <textarea id={`ret-${band.n}`} rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Nima noto‘g‘ri va nimani yuklash kerak"
            className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent" />
          <button type="button" className={cx(btn.primary, 'self-start py-1 text-xs')} disabled={!comment.trim()} onClick={() => { onReview(band.n, 'qaytarildi', comment.trim()); setOpen(false) }}>Qaytarish</button>
        </div>
      )}
    </div>
  )
  return <BandCard band={band} tlm={tlm} readOnly footer={footer} />
}

function DocsList({ tlm }: { tlm: Tlm }) {
  const ids = requiredDocIds(tlm)
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface">
        {ids.map((id) => {
          const e = tlm.docs[id]
          return (
            <div key={id} className="flex flex-col gap-1.5 px-4 py-3">
              <p className="font-semibold">{docById.get(id)?.title}</p>
              {e?.files?.length ? e.files.map((f) => (
                <p key={f.id} className="flex min-w-0 items-center gap-2 text-sm text-muted"><FileText size={14} className="shrink-0" /><span className="min-w-0 truncate">{f.name}</span><span className="num shrink-0 text-xs">{fmtSize(f.size)} · {fmtDate(f.uploadedAt)}</span></p>
              )) : e?.na ? <p className="text-sm text-warn">Mavjud emas: {e.naReason || 'sabab ko‘rsatilmagan'}</p> : <p className="text-sm text-bad">Yuklanmagan</p>}
            </div>
          )
        })}
      </div>
      <h2 className="text-lg font-bold">Fotosuratlar</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {anketa.photos.map((ph) => (
          <Card key={ph.id} className="flex items-center justify-between gap-2 px-4 py-3 text-sm">
            <span>{ph.title}</span>
            <span className={cx('num text-xs font-semibold', tlm.photos[ph.id]?.length ? 'text-ok' : 'text-bad')}>{tlm.photos[ph.id]?.length ?? 0} ta</span>
          </Card>
        ))}
      </div>
    </div>
  )
}
