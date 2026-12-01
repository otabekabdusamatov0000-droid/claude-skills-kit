import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BandCard } from '../../components/BandCard'
import { btn } from '../../components/ui'
import { bandState, visibleSections } from '../../lib/rules'
import { isLocked, useTlmCtx } from './TlmShell'

export function SectionPage() {
  const { sectionId } = useParams()
  const { tlm, update } = useTlmCtx()
  const sections = visibleSections(tlm.profile)
  const idx = sections.findIndex((s) => s.id === sectionId)
  const s = sections[idx]
  if (!s) return <p className="text-muted">Bu bo‘lim profilingizga tegishli emas. <Link className="text-accent underline" to="../profil">Profilga qaytish</Link></p>
  const prev = sections[idx - 1]
  const next = sections[idx + 1]
  const done = s.bands.filter((b) => bandState(b, tlm).complete).length
  const ro = isLocked(tlm.status)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Bo‘lim {idx + 1} / {sections.length}</p>
          <h1 className="text-2xl font-extrabold">{s.title}</h1>
        </div>
        <p className="num text-sm text-muted">{done} / {s.bands.length} band to‘ldirilgan</p>
      </div>
      {ro && <p className="rounded-md bg-surface-2 px-3 py-2 text-sm text-muted">Anketa yuborilgan. O‘zgartirish faqat vazirlik qaytargandan keyin mumkin.</p>}
      {s.bands.map((b) => (
        <BandCard key={b.n} band={b} tlm={tlm} readOnly={ro} docsLink="../hujjatlar"
          onAnswer={(itemId, a) => update((t) => {
            const answers = { ...t.answers }
            if (a === undefined) delete answers[itemId]; else answers[itemId] = a
            return { ...t, answers, status: t.status === 'yangi' ? 'toldirilmoqda' : t.status }
          })} />
      ))}
      <div className="flex flex-wrap justify-between gap-3 pt-2">
        {prev ? <Link to={`../bolim/${prev.id}`} className={btn.ghost}><ArrowLeft size={16} /> {prev.title}</Link> : <span />}
        {next ? <Link to={`../bolim/${next.id}`} className={btn.primary}>{next.title} <ArrowRight size={16} /></Link>
          : <Link to="../hujjatlar" className={btn.primary}>Hujjatlarga o‘tish <ArrowRight size={16} /></Link>}
      </div>
    </div>
  )
}
