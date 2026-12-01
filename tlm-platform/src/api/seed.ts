import { anketa } from '../data/schema'
import { emptyProfile, visibleBands, requiredDocIds } from '../lib/rules'
import type { Answer, FileMeta, Profile, Tlm, TlmStatus } from './types'

export const REGIONS = [
  'Qoraqalpog‘iston Respublikasi', 'Andijon viloyati', 'Buxoro viloyati', 'Jizzax viloyati', 'Qashqadaryo viloyati',
  'Navoiy viloyati', 'Namangan viloyati', 'Samarqand viloyati', 'Surxondaryo viloyati', 'Sirdaryo viloyati',
  'Toshkent viloyati', 'Farg‘ona viloyati', 'Xorazm viloyati', 'Toshkent shahri',
]

function rng(seed: number) {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32)
}

const iso = (daysAgo: number) => new Date(Date.UTC(2026, 10, 30) - daysAgo * 864e5).toISOString()
export const uid = () => Math.random().toString(36).slice(2, 10)

const fakeFile = (name: string, r: () => number, daysAgo: number): FileMeta => ({
  id: uid(), name, size: Math.round(200_000 + r() * 4_000_000), type: name.endsWith('.jpg') ? 'image/jpeg' : 'application/pdf',
  uploadedAt: iso(daysAgo),
})

type SeedSpec = {
  id: string; name: string; stir: string; region: string; district: string; status: TlmStatus
  profile: Partial<Profile>; fill: number; failRate: number; seed: number; person: string
}

const SPECS: SeedSpec[] = [
  { id: 'demo-xalqaro', name: 'Namuna: Chirchiq xalqaro TLM', stir: '305 112 874', region: 'Toshkent viloyati', district: 'Chirchiq shahri', status: 'toldirilmoqda',
    profile: { type: 'xalqaro', warehouseClasses: ['A', 'B'], hasRail: true, openCustoms: true }, fill: 0.45, failRate: 0.08, seed: 11, person: 'A. Karimov' },
  { id: 'smp-02', name: 'Namuna: Navoiy hududiy TLM', stir: '307 448 120', region: 'Navoiy viloyati', district: 'Karmana tumani', status: 'yuborildi',
    profile: { type: 'hududiy', warehouseClasses: ['B+', 'S'], hasRail: true }, fill: 1, failRate: 0.06, seed: 22, person: 'D. Rahimova' },
  { id: 'smp-03', name: 'Namuna: Termiz xalqaro TLM', stir: '306 901 455', region: 'Surxondaryo viloyati', district: 'Termiz shahri', status: 'tekshiruvda',
    profile: { type: 'xalqaro', warehouseClasses: ['A+', 'A'], hasRail: true, hasRiver: true, oversize: true, openCustoms: true }, fill: 1, failRate: 0.04, seed: 33, person: 'S. Normatov' },
  { id: 'smp-04', name: 'Namuna: Andijon hududiy TLM', stir: '303 220 761', region: 'Andijon viloyati', district: 'Asaka tumani', status: 'qaytarildi',
    profile: { type: 'hududiy', warehouseClasses: ['B'] }, fill: 1, failRate: 0.18, seed: 44, person: 'M. Yusupov' },
  { id: 'smp-05', name: 'Namuna: Samarqand hududiy TLM', stir: '304 556 309', region: 'Samarqand viloyati', district: 'Pastdarg‘om tumani', status: 'tasdiqlandi',
    profile: { type: 'hududiy', warehouseClasses: ['B+', 'B'], hasRail: true }, fill: 1, failRate: 0, seed: 55, person: 'N. Saidova' },
  { id: 'smp-06', name: 'Namuna: Xorazm hududiy TLM', stir: '308 014 552', region: 'Xorazm viloyati', district: 'Urganch tumani', status: 'yangi',
    profile: {}, fill: 0, failRate: 0, seed: 66, person: 'B. Qodirov' },
  { id: 'smp-07', name: 'Namuna: Farg‘ona hududiy TLM', stir: '302 775 018', region: 'Farg‘ona viloyati', district: 'Quvasoy shahri', status: 'toldirilmoqda',
    profile: { type: 'hududiy', warehouseClasses: ['S', 'D'] }, fill: 0.2, failRate: 0.1, seed: 77, person: 'G. Abdullayeva' },
  { id: 'smp-08', name: 'Namuna: Qarshi xalqaro TLM', stir: '309 330 670', region: 'Qashqadaryo viloyati', district: 'Qarshi tumani', status: 'yuborildi',
    profile: { type: 'xalqaro', warehouseClasses: ['A'], hasRail: true }, fill: 1, failRate: 0.12, seed: 88, person: 'O. Tursunov' },
]

function buildTlm(s: SeedSpec): Tlm {
  const r = rng(s.seed)
  const profile = { ...emptyProfile(), ...s.profile }
  const tlm: Tlm = {
    id: s.id, name: s.name, stir: s.stir, region: s.region, district: s.district,
    contact: { person: s.person, phone: '+998 ' + String(90 + Math.floor(r() * 9)) + ' ' + String(100 + Math.floor(r() * 899)) + '-' + String(10 + Math.floor(r() * 89)) + '-' + String(10 + Math.floor(r() * 89)) },
    status: s.status, inviteToken: uid() + uid(), profile, answers: {}, docs: {}, photos: {}, reviews: {}, notes: {}, resubmitted: [],
    history: [{ at: iso(20), actor: 'vazirlik', action: 'TLM qo‘shildi, havola yuborildi' }],
    updatedAt: iso(Math.floor(r() * 10)), isSample: true,
  }
  if (!profile.type) return tlm
  for (const b of visibleBands(profile)) {
    for (const it of b.items) {
      if (r() > s.fill) continue
      const fail = r() < s.failRate
      let a: Answer
      const inp = it.input
      if (inp.kind === 'text') a = { value: b.n === 1 ? s.name.replace('Namuna: ', '') + ' MChJ' : '52.29 — Transport uchun yordamchi faoliyat' }
      else if (inp.kind === 'multi') a = { value: inp.options.filter(() => r() > 0.5).slice(0, 3).concat(inp.options[0]).filter((v, i, x) => x.indexOf(v) === i) }
      else if (inp.kind === 'number') {
        const min = inp.minByType ? inp.minByType[profile.type] : inp.min
        let v: number
        if (inp.max !== undefined) v = fail ? +(inp.max + 0.5 + r() * 3).toFixed(1) : +(0.3 + r() * (inp.max - 0.4)).toFixed(1)
        else if (min !== undefined) v = fail ? +(min * (0.6 + r() * 0.3)).toFixed(1) : +(min * (1 + r() * 0.6)).toFixed(1)
        else v = Math.round(800 + r() * 12000)
        a = { value: v }
      } else a = { value: fail ? 'yoq' : r() < 0.06 ? 'na' : 'bor' }
      if (b.n === 11) a.source = 'Kadastr agentligi'
      tlm.answers[it.id] = a
    }
  }
  for (const b of visibleBands(profile)) {
    if (!b.optional && b.items.some((i) => tlm.answers[i.id]?.value === 'yoq')) tlm.notes[b.n] = 'Bartaraf etish 2027-yil I choragiga rejalashtirilgan (namuna izoh).'
  }
  const docs = requiredDocIds(tlm)
  docs.forEach((d, i) => {
    if (r() > s.fill) return
    tlm.docs[d] = { files: [fakeFile(`${d}_${anketa.documents.find((x) => x.id === d)!.title.slice(0, 28).replace(/[^\p{L}\p{N}]+/gu, '_')}.pdf`, r, i % 9)] }
  })
  anketa.photos.forEach((p, i) => {
    if (r() > s.fill) return
    tlm.photos[p.id] = [fakeFile(`${p.id}_1.jpg`, r, i), fakeFile(`${p.id}_2.jpg`, r, i)]
  })
  if (profile.type) tlm.history.push({ at: iso(15), actor: 'tlm', action: 'Anketani to‘ldirishni boshladi' })
  if (['yuborildi', 'tekshiruvda', 'qaytarildi', 'tasdiqlandi'].includes(s.status)) {
    tlm.submittedAt = iso(2 + Math.floor(r() * 6))
    tlm.history.push({ at: tlm.submittedAt, actor: 'tlm', action: 'Vazirlikka yuborildi' })
  }
  const vb = visibleBands(profile)
  if (s.status === 'tekshiruvda') vb.slice(0, 18).forEach((b) => (tlm.reviews[b.n] = { status: 'qabul', at: iso(1) }))
  if (s.status === 'tasdiqlandi') {
    vb.forEach((b) => (tlm.reviews[b.n] = { status: 'qabul', at: iso(1) }))
    tlm.verdict = 'mos'
    tlm.history.push({ at: iso(1), actor: 'vazirlik', action: 'Tasdiqlandi', note: 'Namunaviy talablarga mos' })
  }
  if (s.status === 'qaytarildi') {
    vb.forEach((b) => (tlm.reviews[b.n] = { status: 'qabul', at: iso(1) }))
    tlm.reviews[11] = { status: 'qaytarildi', comment: 'Kadastr pasportidagi maydon anketadagidan farq qiladi. Yangilangan kadastr pasportini yuklang.', at: iso(1) }
    tlm.reviews[30] = { status: 'qaytarildi', comment: 'Nazorat yo‘lagi kengligi bo‘yicha o‘lchov dalolatnomasi yuklanmagan.', at: iso(1) }
    tlm.reviewerNote = 'Ikki band bo‘yicha aniqlik kiritish kerak.'
    tlm.history.push({ at: iso(1), actor: 'vazirlik', action: 'Qaytarildi', note: '2 ta band' })
  }
  return tlm
}

export const seedTlms = (): Tlm[] => SPECS.map(buildTlm)
