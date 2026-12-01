import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Landmark, RotateCcw } from 'lucide-react'
import { api, type Tlm } from '../api'
import { DemoBanner, TopBar } from '../components/TopBar'
import { btn, Card, StatusPill } from '../components/ui'
import { allBandCount } from '../lib/rules'
import { anketa } from '../data/schema'

const STEPS = [
  ['Vazirlik havola yuboradi', 'Har bir TLMga STIR bo‘yicha shaxsiy havola. Nomi, STIR, maydon davlat bazalaridan oldindan to‘ldiriladi.'],
  ['TLM anketani to‘ldiradi', 'Avval profil: turi va ombor toifalari. Shunga qarab faqat tegishli bandlar ko‘rinadi. Har bir hujjat bir marta yuklanadi.'],
  ['Vazirlik tekshiradi', 'Raqamli talablar avtomatik tekshiriladi. Xodim har bir bandni qabul qiladi yoki izoh bilan qaytaradi.'],
]

export function RoleSelect() {
  const [tlms, setTlms] = useState<Tlm[]>([])
  const [reset, setReset] = useState(0)
  useEffect(() => { void api.listTlms().then(setTlms) }, [reset])
  const demo = tlms.find((t) => t.id === 'demo-xalqaro')

  return (
    <div className="min-h-full">
      <DemoBanner />
      <TopBar />
      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 md:py-12">
        <section className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Namunaviy talablar asosida xatlov</p>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-4xl">Transport-logistika markazlaridan ma’lumot va hujjatlarni bitta joyda yig‘ish</h1>
          <p className="max-w-2xl text-[15px] text-muted">
            Anketa {allBandCount} banddan iborat, lekin TLM faqat o‘ziga tegishlilarini ko‘radi. {anketa.documents.length} turdagi hujjat
            bir marta yuklanadi va kerakli bandlarga avtomatik bog‘lanadi.
          </p>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col gap-4 p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent"><Building2 size={20} /></span>
              <div>
                <h2 className="text-lg font-bold">TLM vakili</h2>
                <p className="text-sm text-muted">Anketani to‘ldirish va hujjat yuklash</p>
              </div>
            </div>
            {demo && (
              <div className="flex flex-wrap items-center gap-2 rounded-md bg-surface-2 px-3 py-2 text-sm">
                <span className="min-w-0 flex-1 truncate font-medium">{demo.name}</span>
                <StatusPill status={demo.status} />
              </div>
            )}
            <Link to={`/tlm/${demo?.id ?? 'demo-xalqaro'}`} className={btn.primary + ' self-start'}>
              Namuna TLM sifatida kirish <ArrowRight size={16} />
            </Link>
            <p className="text-xs text-muted">Haqiqiy tizimda TLM vazirlik yuborgan shaxsiy havola yoki OneID orqali kiradi.</p>
          </Card>

          <Card className="flex flex-col gap-4 p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent"><Landmark size={20} /></span>
              <div>
                <h2 className="text-lg font-bold">Vazirlik xodimi</h2>
                <p className="text-sm text-muted">Jarayonni kuzatish va tekshirish</p>
              </div>
            </div>
            <p className="text-sm text-muted">{tlms.length} ta TLM · {tlms.filter((t) => t.status === 'yuborildi').length} tasi tekshiruvni kutmoqda</p>
            <Link to="/vazirlik" className={btn.primary + ' self-start'}>Vazirlik paneliga kirish <ArrowRight size={16} /></Link>
          </Card>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">Jarayon</h2>
          <ol className="grid gap-3 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex gap-3 rounded-lg border border-line bg-surface p-4">
                <span className="num font-mono text-sm font-semibold text-accent">{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[15px] font-bold">{t}</h3>
                  <p className="text-sm text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <button type="button" className={btn.quiet + ' self-start'} onClick={() => void api.resetDemo().then(() => setReset((x) => x + 1))}>
          <RotateCcw size={14} /> Namunaviy ma’lumotlarni boshlang‘ich holatga qaytarish
        </button>
      </main>
    </div>
  )
}
