import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Copy, Download, Plus, Search, X } from 'lucide-react'
import { DEADLINE, daysLeft } from '../../config'
import { api, type Tlm, type TlmStatus } from '../../api'
import { REGIONS } from '../../api/seed'
import { DemoBanner, TopBar } from '../../components/TopBar'
import { Bar, btn, Card, cx, fmtDate, STATUS, StatusPill } from '../../components/ui'
import { progress } from '../../lib/rules'
import { inviteLink } from '../../lib/invite'


export function AdminDashboard() {
  const [tlms, setTlms] = useState<Tlm[]>([])
  const [q, setQ] = useState('')
  const [region, setRegion] = useState('')
  const [status, setStatus] = useState<TlmStatus | ''>('')
  const [adding, setAdding] = useState(false)
  const [created, setCreated] = useState<Tlm | null>(null)
  const nav = useNavigate()
  useEffect(() => { void api.listTlms().then(setTlms) }, [created])

  const rows = useMemo(() => tlms.map((t) => ({ t, p: progress(t) })), [tlms])
  const filtered = rows.filter(({ t }) =>
    (!q || (t.name + t.stir).toLowerCase().includes(q.toLowerCase())) && (!region || t.region === region) && (!status || t.status === status))
  const by = (s: TlmStatus[]) => tlms.filter((t) => s.includes(t.status)).length
  const kpis = [
    { label: 'Jami TLM', v: tlms.length, tone: 'text-fg' },
    { label: 'To‘ldirilmoqda', v: by(['yangi', 'toldirilmoqda']), tone: 'text-accent' },
    { label: 'Tekshiruv kutmoqda', v: by(['yuborildi', 'tekshiruvda']), tone: 'text-warn' },
    { label: 'Qaytarilgan', v: by(['qaytarildi']), tone: 'text-bad' },
    { label: 'Tasdiqlangan', v: by(['tasdiqlandi']), tone: 'text-ok' },
  ]

  return (
    <div className="min-h-full">
      <DemoBanner />
      <TopBar home="/"><span className="text-sm font-medium text-muted">Vazirlik paneli</span></TopBar>
      <main className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold">TLMlar xatlovi</h1>
            <p className="text-sm text-muted">Topshirish muddati: <span className="num font-semibold text-fg">{fmtDate(DEADLINE + 'T12:00:00')}</span> · {daysLeft() >= 0 ? `${daysLeft()} kun qoldi` : 'muddat o‘tgan'}</p>
          </div>
          <button type="button" className={btn.ghost} onClick={() => exportCsv(filtered.map((r) => r.t))}><Download size={16} /> Excel (CSV)</button>
          <button type="button" className={btn.primary} onClick={() => { setAdding(true); setCreated(null) }}><Plus size={16} /> TLM qo‘shish</button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {kpis.map((k) => (
            <Card key={k.label} className="flex flex-col gap-1 p-3.5">
              <span className="text-xs text-muted">{k.label}</span>
              <span className={cx('num font-display text-2xl font-extrabold', k.tone)}>{k.v}</span>
            </Card>
          ))}
        </div>

        {adding && <AddTlm onClose={() => setAdding(false)} onCreated={(t) => { setCreated(t); setAdding(false) }} />}
        {created && <InviteNotice tlm={created} onClose={() => setCreated(null)} />}

        <div className="flex flex-wrap gap-2">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line bg-surface px-2.5 sm:max-w-xs">
            <Search size={15} className="text-muted" />
            <input id="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nomi yoki STIR" className="min-w-0 flex-1 bg-transparent py-1.5 text-sm outline-none" />
          </label>
          <select id="region" value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm">
            <option value="">Barcha hududlar</option>
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
          </select>
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value as TlmStatus | '')} className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm">
            <option value="">Barcha holatlar</option>
            {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="border-b border-line bg-surface-2 text-xs text-muted">
              <tr>
                <th className="px-4 py-2.5 font-semibold">TLM</th>
                <th className="px-3 py-2.5 font-semibold">Hudud</th>
                <th className="px-3 py-2.5 font-semibold">Turi</th>
                <th className="px-3 py-2.5 font-semibold">Holat</th>
                <th className="w-44 px-3 py-2.5 font-semibold">To‘ldirilganlik</th>
                <th className="px-3 py-2.5 text-right font-semibold">Talabga muvofiqlik</th>
                <th className="px-4 py-2.5 text-right font-semibold">Yangilangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map(({ t, p }) => (
                <tr key={t.id} className="cursor-pointer hover:bg-surface-2" onClick={() => nav(`/vazirlik/tlm/${t.id}`)}>
                  <td className="px-4 py-3">
                    <Link to={`/vazirlik/tlm/${t.id}`} className="font-semibold hover:text-accent" onClick={(e) => e.stopPropagation()}>{t.name}</Link>
                    <div className="num text-xs text-muted">STIR {t.stir}</div>
                  </td>
                  <td className="px-3 py-3 text-muted">{t.region}</td>
                  <td className="px-3 py-3">{t.profile.type === 'xalqaro' ? 'Xalqaro' : t.profile.type === 'hududiy' ? 'Hududiy' : '—'}</td>
                  <td className="px-3 py-3"><StatusPill status={t.status} /></td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2"><Bar value={p.percent} tone={p.percent === 100 ? 'ok' : 'accent'} /><span className="num w-9 text-right text-xs">{p.percent}%</span></div>
                  </td>
                  <td className="num px-3 py-3 text-right">
                    {t.verdict ? <span className={cx('rounded-full px-2 py-0.5 text-xs font-semibold', t.verdict === 'mos' ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad')}>{t.verdict === 'mos' ? 'Mos' : 'Mos emas'}</span>
                      : p.compliance === null ? <span className="text-muted">—</span>
                      : <span className={cx('font-semibold', p.compliance >= 95 ? 'text-ok' : p.compliance >= 80 ? 'text-warn' : 'text-bad')}>{p.compliance}%</span>}
                    {p.failed > 0 && <div className="text-xs text-bad">{p.failed} ta mos emas</div>}
                  </td>
                  <td className="num px-4 py-3 text-right text-muted">{fmtDate(t.updatedAt)}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-muted">Filtrga mos TLM topilmadi</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

function exportCsv(list: Tlm[]) {
  const head = ['Nomi', 'STIR', 'Hudud', 'Tuman', 'Turi', 'Holat', 'To‘ldirilganlik %', 'Muvofiqlik %', 'Mos emas bandlar', 'Xulosa', 'Yuborilgan', 'Mas’ul', 'Telefon']
  const rows = list.map((t) => {
    const p = progress(t)
    return [t.name, t.stir, t.region, t.district, t.profile.type ?? '', STATUS[t.status].label, p.percent, p.compliance ?? '', p.failed,
      t.verdict === 'mos' ? 'Mos' : t.verdict === 'mos_emas' ? 'Mos emas' : '', fmtDate(t.submittedAt), t.contact.person, t.contact.phone]
  })
  const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n')
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url; a.download = `tlm-xatlov-${new Date().toISOString().slice(0, 10)}.csv`; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function AddTlm({ onClose, onCreated }: { onClose: () => void; onCreated: (t: Tlm) => void }) {
  const [f, setF] = useState({ name: '', stir: '', region: REGIONS[0], district: '', person: '', phone: '' })
  const field = (k: keyof typeof f, label: string, ph = '') => (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-xs text-muted">{label}</span>
      <input id={`new-${k}`} value={f[k]} placeholder={ph} onChange={(e) => setF({ ...f, [k]: e.target.value })}
        className="rounded-md border border-line bg-surface px-2.5 py-1.5 outline-none focus:border-accent" />
    </label>
  )
  const valid = f.name.trim() && /^\d{9}$/.test(f.stir.replace(/\s/g, ''))
  return (
    <Card className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Yangi TLM qo‘shish</h2>
        <button type="button" aria-label="Yopish" className="rounded p-1 text-muted hover:bg-surface-2" onClick={onClose}><X size={18} /></button>
      </div>
      <p className="text-sm text-muted">Haqiqiy tizimda STIR kiritilgach nomi va manzili yagona reyestrdan avtomatik olinadi.</p>
      <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" onSubmit={(e) => {
        e.preventDefault()
        if (!valid) return
        void api.createTlm({ name: f.name.trim(), stir: f.stir.replace(/\s/g, '').replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3'), region: f.region, district: f.district, contact: { person: f.person, phone: f.phone } }).then(onCreated)
      }}>
        {field('name', 'Nomi', 'Masalan: Buxoro hududiy TLM')}
        {field('stir', 'STIR (9 raqam)', '301234567')}
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-xs text-muted">Hudud</span>
          <select id="new-region" value={f.region} onChange={(e) => setF({ ...f, region: e.target.value })} className="rounded-md border border-line bg-surface px-2.5 py-1.5">
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        {field('district', 'Tuman / shahar')}
        {field('person', 'Mas’ul shaxs')}
        {field('phone', 'Telefon', '+998 __ ___-__-__')}
        <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
          <button type="submit" className={btn.primary} disabled={!valid}>Qo‘shish va havola yaratish</button>
          <button type="button" className={btn.ghost} onClick={onClose}>Bekor qilish</button>
        </div>
      </form>
    </Card>
  )
}

function InviteNotice({ tlm, onClose }: { tlm: Tlm; onClose: () => void }) {
  const link = inviteLink(tlm)
  const [copied, setCopied] = useState(false)
  return (
    <Card className="flex flex-col gap-2 border-accent p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-bold">{tlm.name} qo‘shildi</h2>
        <button type="button" aria-label="Yopish" className="rounded p-1 text-muted hover:bg-surface-2" onClick={onClose}><X size={18} /></button>
      </div>
      <p className="text-sm text-muted">Shu havolani TLM mas’ul shaxsiga yuboring. Haqiqiy tizimda havola SMS va e-pochta orqali avtomatik jo‘natiladi.</p>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <code className="min-w-0 flex-1 select-all break-all rounded-md bg-surface-2 px-2.5 py-1.5 font-mono text-xs">{link}</code>
        <button type="button" className={btn.ghost} onClick={() => { navigator.clipboard?.writeText(link).then(() => setCopied(true)).catch(() => setCopied(false)) }}>
          <Copy size={14} /> {copied ? 'Nusxalandi' : 'Nusxalash'}
        </button>
      </div>
    </Card>
  )
}
