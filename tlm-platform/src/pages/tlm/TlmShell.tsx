import { NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom'
import { Camera, Check, ClipboardList, FolderOpen, Send } from 'lucide-react'
import { useTlm, type TlmCtx } from '../../lib/useTlm'
import { DemoBanner, TopBar } from '../../components/TopBar'
import { Bar, cx, StatusPill } from '../../components/ui'
import { bandState, progress, visibleSections } from '../../lib/rules'
import { DEADLINE, daysLeft } from '../../config'
import { fmtDate } from '../../components/ui'

export const useTlmCtx = () => useOutletContext<TlmCtx>()

export function TlmShell() {
  const { id } = useParams()
  const ctx = useTlm(id)
  const { tlm, loading, savedAt } = ctx
  if (loading) return <div className="p-8 text-muted">Yuklanmoqda…</div>
  if (!tlm) return <div className="p-8">TLM topilmadi. Havolani tekshiring.</div>

  const p = progress(tlm)
  const sections = visibleSections(tlm.profile)
  const item = (to: string, label: React.ReactNode, meta?: React.ReactNode, icon?: React.ReactNode) => (
    <NavLink to={to} className={({ isActive }) => cx(
      'flex shrink-0 items-center gap-2 rounded-md px-2.5 py-1.5 text-sm md:shrink',
      isActive ? 'bg-accent-soft font-semibold text-accent' : 'text-fg hover:bg-surface-2')}>
      {icon}
      <span className="min-w-0 flex-1 md:truncate">{label}</span>
      {meta}
    </NavLink>
  )
  const count = (a: number, b: number) => (
    <span className={cx('num shrink-0 text-xs', a === b && b > 0 ? 'text-ok' : 'text-muted')}>{a === b && b > 0 ? <Check size={14} /> : `${a}/${b}`}</span>
  )

  return (
    <div className="min-h-full">
      {tlm.isSample && <DemoBanner />}
      <TopBar>
        <span className="hidden text-xs text-muted sm:inline">{savedAt ? 'Saqlandi' : 'Avtomatik saqlanadi'}</span>
        <StatusPill status={tlm.status} />
      </TopBar>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-5 md:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="flex min-w-0 flex-col gap-4 md:sticky md:top-20 md:self-start">
          <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3.5">
            <p className="text-sm font-bold leading-snug">{tlm.name}</p>
            <p className="num text-xs text-muted">STIR {tlm.stir} · {tlm.region}</p>
            <div className="mt-1 flex items-baseline justify-between text-xs">
              <span className="text-muted">Umumiy holat</span>
              <span className="num font-semibold">{p.percent}%</span>
            </div>
            <Bar value={p.percent} />
            {(tlm.status === 'yangi' || tlm.status === 'toldirilmoqda' || tlm.status === 'qaytarildi') && (
              <p className={cx('text-xs', daysLeft() <= 3 ? 'font-semibold text-bad' : 'text-muted')}>
                Muddat: {fmtDate(DEADLINE + 'T12:00:00')} · {daysLeft() >= 0 ? `${daysLeft()} kun qoldi` : 'muddat o‘tgan'}
              </p>
            )}
          </div>
          <nav aria-label="Anketa bo‘limlari" className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-col md:overflow-visible md:px-0">
            {item('profil', 'Profil', p.profileDone ? <Check size={14} className="text-ok" /> : <span className="text-xs text-warn">boshlang</span>, <ClipboardList size={15} className="shrink-0" />)}
            {sections.length > 0 && <p className="hidden px-2.5 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted md:block">Anketa</p>}
            {p.profileDone && sections.map((s) => {
              const done = s.bands.filter((b) => bandState(b, tlm).complete).length
              const returned = s.bands.some((b) => tlm.reviews[b.n]?.status === 'qaytarildi')
              return <span key={s.id} className="contents">{item(`bolim/${s.id}`, s.title, returned ? <span className="size-2 shrink-0 rounded-full bg-bad" title="Qaytarilgan band bor" /> : count(done, s.bands.length))}</span>
            })}
            <p className="hidden px-2.5 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted md:block">Ilovalar</p>
            {item('hujjatlar', 'Hujjatlar', count(p.docsDone, p.docs), <FolderOpen size={15} className="shrink-0" />)}
            {item('fotosuratlar', 'Fotosuratlar', count(p.photosDone, p.photos), <Camera size={15} className="shrink-0" />)}
            {item('yuborish', 'Tekshirish va yuborish', null, <Send size={15} className="shrink-0" />)}
          </nav>
        </aside>
        <main className="min-w-0">
          <Outlet context={ctx} />
        </main>
      </div>
    </div>
  )
}
