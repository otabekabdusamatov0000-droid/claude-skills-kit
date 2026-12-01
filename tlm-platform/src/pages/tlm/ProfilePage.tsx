import { Link } from 'react-router-dom'
import { ArrowRight, Database } from 'lucide-react'
import type { Profile, TlmType, WarehouseClass } from '../../api/types'
import { btn, Card, cx } from '../../components/ui'
import { allBandCount, canEditProfile, visibleBands, visibleSections } from '../../lib/rules'
import { useTlmCtx } from './TlmShell'

const TYPES: { v: TlmType; title: string; desc: string }[] = [
  { v: 'xalqaro', title: 'Xalqaro TLM', desc: 'Maydoni kamida 4 ga. Xorijga to‘g‘ridan-to‘g‘ri yuk jo‘natadi, bojxona nazorati zonasi bor.' },
  { v: 'hududiy', title: 'Hududiy TLM', desc: 'Maydoni kamida 3 ga. Viloyat va tumanlarga yuk taqsimlaydi.' },
]
const CLASSES: { v: WarehouseClass; desc: string }[] = [
  { v: 'A+', desc: 'Shift ≥ 13 m, ustunlar oralig‘i ≥ 24 m' },
  { v: 'A', desc: 'Shift ≥ 10 m, ko‘p qavatli stellaj' },
  { v: 'B+', desc: 'Shift ≥ 8 m, yangi yoki rekonstruksiya' },
  { v: 'B', desc: 'Shift ≥ 6 m, 1–2 qavat' },
  { v: 'S', desc: 'Ishlab chiqarish binosi yoki isitiladigan angar' },
  { v: 'D', desc: 'Yerto‘la yoki isitilmaydigan angar' },
]
const FLAGS: { k: keyof Pick<Profile, 'hasRail' | 'hasRiver' | 'oversize' | 'openCustoms'>; label: string; onlyIntl?: boolean }[] = [
  { k: 'hasRail', label: 'Temir yo‘l orqali xizmat ko‘rsatiladi' },
  { k: 'hasRiver', label: 'Daryo yo‘li mavjud', onlyIntl: true },
  { k: 'oversize', label: 'Katta o‘lchamli, og‘ir vaznli yuklarga xizmat ko‘rsatiladi' },
  { k: 'openCustoms', label: 'Ochiq turdagi bojxona ombori bor' },
]

export function ProfilePage() {
  const { tlm, update } = useTlmCtx()
  const ro = !canEditProfile(tlm)
  const p = tlm.profile
  const set = (patch: Partial<Profile>) => update((t) => ({ ...t, status: t.status === 'yangi' ? 'toldirilmoqda' : t.status, profile: { ...t.profile, ...patch } }))
  const bands = visibleBands(p).length
  const first = visibleSections(p)[0]
  const intlNoWarehouse = p.type === 'xalqaro' && !p.warehouseClasses.some((c) => ['A+', 'A', 'B+', 'B'].includes(c))

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-extrabold">Profil</h1>
        <p className="text-sm text-muted">Bu javoblar anketada qaysi bandlar ko‘rinishini belgilaydi.</p>
      </div>
      {ro && <p className="rounded-md bg-surface-2 px-3 py-2 text-sm text-muted">Anketa yuborilgan, profilni o‘zgartirib bo‘lmaydi. Profilda xato bo‘lsa, vazirlikka murojaat qiling.</p>}

      <Card className="p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-accent"><Database size={14} /> Davlat bazalaridan olingan</div>
        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {[['Nomi', tlm.name], ['STIR', tlm.stir], ['Hudud', `${tlm.region}, ${tlm.district}`], ['Mas’ul shaxs', `${tlm.contact.person} · ${tlm.contact.phone}`]].map(([k, v]) => (
            <div key={k} className="flex min-w-0 flex-col"><dt className="text-xs text-muted">{k}</dt><dd className="num truncate font-medium">{v}</dd></div>
          ))}
        </dl>
      </Card>

      <fieldset disabled={ro} className="flex flex-col gap-3">
        <legend className="mb-2 text-[15px] font-bold">TLM turi</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {TYPES.map((o) => (
            <label key={o.v} className={cx('flex cursor-pointer gap-3 rounded-lg border bg-surface p-4', p.type === o.v ? 'border-accent ring-1 ring-accent' : 'border-line hover:border-muted')}>
              <input type="radio" name="tlm-type" className="mt-1 accent-[var(--accent)]" checked={p.type === o.v}
                onChange={() => set({ type: o.v, hasRiver: o.v === 'xalqaro' ? p.hasRiver : false })} />
              <span className="flex flex-col gap-0.5"><span className="font-bold">{o.title}</span><span className="text-sm text-muted">{o.desc}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={ro} className="flex flex-col gap-3">
        <legend className="mb-2 text-[15px] font-bold">Mavjud ombor toifalari</legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CLASSES.map((c) => {
            const on = p.warehouseClasses.includes(c.v)
            return (
              <label key={c.v} className={cx('flex cursor-pointer items-start gap-3 rounded-lg border bg-surface p-3', on ? 'border-accent' : 'border-line hover:border-muted')}>
                <input type="checkbox" className="mt-1 accent-[var(--accent)]" checked={on}
                  onChange={() => set({ warehouseClasses: on ? p.warehouseClasses.filter((x) => x !== c.v) : [...p.warehouseClasses, c.v] })} />
                <span className="flex flex-col"><span className="font-mono text-sm font-semibold">«{c.v}»</span><span className="text-xs text-muted">{c.desc}</span></span>
              </label>
            )
          })}
        </div>
        {intlNoWarehouse && <p className="rounded-md bg-warn-soft px-3 py-2 text-sm text-warn">Xalqaro TLMda «B», «B+», «A» yoki «A+» toifadagi kamida bitta ombor bo‘lishi kerak.</p>}
      </fieldset>

      <fieldset disabled={ro} className="flex flex-col gap-2">
        <legend className="mb-2 text-[15px] font-bold">Qo‘shimcha</legend>
        {FLAGS.filter((f) => !f.onlyIntl || p.type === 'xalqaro').map((f) => (
          <label key={f.k} className="flex cursor-pointer items-center gap-3 rounded-md px-1 py-1 text-sm">
            <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={p[f.k]} onChange={() => set({ [f.k]: !p[f.k] })} />
            {f.label}
          </label>
        ))}
      </fieldset>

      <div className="flex flex-wrap items-center gap-3 rounded-lg bg-surface-2 p-4">
        <p className="text-sm">
          {p.type ? <>Sizga <b className="num">{bands}</b> ta band tegishli ({allBandCount} tadan).</> : 'Davom etish uchun TLM turini tanlang.'}
        </p>
        {p.type && first && <Link to={`../bolim/${first.id}`} className={btn.primary + ' ml-auto'}>Anketaga o‘tish <ArrowRight size={16} /></Link>}
      </div>
    </div>
  )
}
