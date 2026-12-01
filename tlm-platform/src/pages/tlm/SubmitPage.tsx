import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, CircleDashed, Send } from 'lucide-react'
import { anketa, bandLabel, docById } from '../../data/schema'
import { btn, Card, cx, fmtDate } from '../../components/ui'
import { bandState, checkItem, docDone, progress, requiredDocIds, returnedBands, visibleSections, withoutHiddenAnswers } from '../../lib/rules'
import { DEADLINE, daysLeft } from '../../config'
import { useTlmCtx } from './TlmShell'

export function SubmitPage() {
  const { tlm, update, flush } = useTlmCtx()
  const [agree, setAgree] = useState(false)
  const p = progress(tlm)
  const sections = visibleSections(tlm.profile)
  const missingBands = sections.flatMap((s) => s.bands.filter((b) => !b.optional && !bandState(b, tlm).complete).map((b) => ({ b, s })))
  const failed = sections.flatMap((s) => s.bands.flatMap((b) => b.items
    .filter((i) => checkItem(i, tlm.answers[i.id], tlm.profile, b.optional) === 'fail')
    .map((i) => ({ b, s, i, v: tlm.answers[i.id]?.value }))))
  const missingDocs = requiredDocIds(tlm).filter((d) => !docDone(tlm, d))
  const missingPhotos = anketa.photos.filter((ph) => !(tlm.photos[ph.id]?.length))
  const missingNotes = sections.flatMap((s) => s.bands
    .filter((b) => !b.optional && b.items.some((i) => tlm.answers[i.id]?.value === 'yoq') && !tlm.notes?.[b.n]?.trim())
    .map((b) => ({ b, s })))
  const ready = p.profileDone && !missingBands.length && !missingDocs.length && !missingPhotos.length && !missingNotes.length
  const locked = tlm.status === 'yuborildi' || tlm.status === 'tekshiruvda' || tlm.status === 'tasdiqlandi'

  const submit = () => {
    update((t) => {
      const again = t.status === 'qaytarildi'
      const resubmitted = again ? returnedBands(t) : []
      const reviews = Object.fromEntries(Object.entries(t.reviews).filter(([, r]) => r.status === 'qabul'))
      const at = new Date().toISOString()
      return {
        ...withoutHiddenAnswers(t), status: 'yuborildi', submittedAt: at, reviews, resubmitted,
        history: [...(t.history ?? []), { at, actor: 'tlm', action: again ? 'Qayta yuborildi' : 'Vazirlikka yuborildi', note: again ? `${resubmitted.length} ta band tuzatildi` : undefined }],
      }
    })
    void flush()
  }

  if (locked) {
    return (
      <Card className="flex flex-col items-start gap-3 p-6">
        <CheckCircle2 size={28} className="text-ok" />
        <h1 className="text-2xl font-extrabold">{tlm.status === 'tasdiqlandi' ? 'Anketa tasdiqlandi' : 'Anketa vazirlikka yuborildi'}</h1>
        {tlm.status === 'tasdiqlandi' && tlm.verdict && (
          <p className={cx('rounded-md px-3 py-2 text-sm font-semibold', tlm.verdict === 'mos' ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad')}>
            Xulosa: {tlm.verdict === 'mos' ? 'Namunaviy talablarga mos' : 'Namunaviy talablarga to‘liq mos emas'}
          </p>
        )}
        {tlm.reviewerNote && tlm.status === 'tasdiqlandi' && <p className="text-sm"><b>Vazirlik izohi:</b> {tlm.reviewerNote}</p>}
        <p className="text-sm text-muted">Yuborilgan sana: {fmtDate(tlm.submittedAt)}. Vazirlik izoh qoldirsa, qaytarilgan bandlar bu yerda va bo‘limlarda qizil bilan ko‘rsatiladi.</p>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-extrabold">Tekshirish va yuborish</h1>
        <p className="text-sm text-muted">Yuborishdan oldin quyidagilarni ko‘rib chiqing. Topshirish muddati: <span className="num font-semibold text-fg">{fmtDate(DEADLINE + 'T12:00:00')}</span>{daysLeft() < 0 && <span className="text-bad"> (muddat o‘tgan)</span>}.</p>
      </div>
      {tlm.status === 'qaytarildi' && tlm.reviewerNote && (
        <p className="rounded-md border border-bad bg-bad-soft px-3 py-2 text-sm text-bad"><b>Vazirlik:</b> {tlm.reviewerNote}</p>
      )}

      <div className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface">
        <Row ok={p.profileDone} title="Profil to‘ldirilgan"><Link className="text-accent underline" to="../profil">Profilni to‘ldirish</Link></Row>
        <Row ok={!missingBands.length} title={missingBands.length ? `${missingBands.length} ta band to‘ldirilmagan` : 'Barcha bandlar to‘ldirilgan'}>
          <ul className="flex flex-wrap gap-1.5">
            {missingBands.slice(0, 40).map(({ b, s }) => (
              <li key={b.n}><Link to={`../bolim/${s.id}`} className="num inline-block rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs hover:text-accent" title={bandLabel(b)}>{b.n}</Link></li>
            ))}
            {missingBands.length > 40 && <li className="text-xs text-muted">va yana {missingBands.length - 40} ta</li>}
          </ul>
        </Row>
        <Row ok={!missingDocs.length} title={missingDocs.length ? `${missingDocs.length} ta hujjat yuklanmagan` : 'Barcha hujjatlar yuklangan'}>
          <ul className="flex flex-col gap-0.5">
            {missingDocs.map((d) => <li key={d}><Link to={`../hujjatlar?doc=${d}`} className="hover:text-accent hover:underline">{docById.get(d)?.title}</Link></li>)}
          </ul>
        </Row>
        <Row ok={!missingNotes.length} title={missingNotes.length ? `${missingNotes.length} ta “mavjud emas” javobiga izoh yozilmagan` : '“Mavjud emas” javoblariga izoh yozilgan'}>
          <ul className="flex flex-wrap gap-1.5">
            {missingNotes.map(({ b, s }) => (
              <li key={b.n}><Link to={`../bolim/${s.id}`} className="num inline-block rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs hover:text-accent">{b.n}</Link></li>
            ))}
          </ul>
        </Row>
        <Row ok={!missingPhotos.length} title={missingPhotos.length ? `${missingPhotos.length} ta hudud surati yo‘q` : 'Fotosuratlar yuklangan'}>
          <Link to="../fotosuratlar" className="hover:text-accent hover:underline">{missingPhotos.map((x) => x.title).join(', ')}</Link>
        </Row>
      </div>

      {failed.length > 0 && (
        <Card className="flex flex-col gap-2 p-4">
          <div className="flex items-center gap-2 font-semibold text-bad"><AlertTriangle size={18} /> Talabga mos kelmaydigan javoblar: {failed.length}</div>
          <p className="text-sm text-muted">Bu yuborishga to‘sqinlik qilmaydi, lekin vazirlik shu bandlarga alohida e’tibor beradi. Javob to‘g‘ri bo‘lsa, izoh sifatida hujjat yuklang.</p>
          <ul className="flex flex-col gap-1 text-sm">
            {failed.map(({ b, s, i, v }) => (
              <li key={i.id} className="flex gap-2">
                <Link to={`../bolim/${s.id}`} className="num shrink-0 font-mono text-xs text-bad hover:underline">{b.n}</Link>
                <span className="min-w-0">{i.text} — <b>{v === 'yoq' ? 'mavjud emas' : String(v)}</b></span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="flex flex-col gap-3 p-4">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" className="mt-0.5 size-4 accent-[var(--accent)]" checked={agree} onChange={() => setAgree(!agree)} />
          Anketadagi ma’lumotlar va yuklangan hujjatlar to‘g‘ri ekanini tasdiqlayman.
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className={btn.primary} disabled={!ready || !agree} onClick={submit}>
            <Send size={16} /> {tlm.status === 'qaytarildi' ? 'Qayta yuborish' : 'Vazirlikka yuborish'}
          </button>
          {!ready && <span className={cx('text-sm text-muted')}>Yuborish uchun yuqoridagi ro‘yxatni yakunlang · {p.requiredAnswered}/{p.requiredItems} javob, {p.docsDone}/{p.docs} hujjat</span>}
        </div>
      </Card>
    </div>
  )
}

function Row({ ok, title, children }: { ok: boolean; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 px-4 py-3">
      <div className="flex items-center gap-2">
        {ok ? <CheckCircle2 size={18} className="text-ok" /> : <CircleDashed size={18} className="text-warn" />}
        <span className="font-semibold">{title}</span>
      </div>
      {!ok && children && <div className="pl-7 text-sm">{children}</div>}
    </div>
  )
}
