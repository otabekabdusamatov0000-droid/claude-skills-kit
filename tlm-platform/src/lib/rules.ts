import { anketa, allBands, type Band, type Item, type Section } from '../data/schema'
import type { Answer, Profile, Tlm } from '../api/types'

export const emptyProfile = (): Profile => ({
  type: null, warehouseClasses: [], hasRail: false, hasRiver: false, oversize: false, openCustoms: false,
})

export function conditionHolds(cond: string | null, p: Profile): boolean {
  if (!cond) return true
  return cond.split('&').every((c) => {
    if (c === 'xalqaro') return p.type === 'xalqaro'
    if (c === 'temir') return p.hasRail
    if (c === 'daryo') return p.hasRiver
    if (c === 'katta_yuk') return p.oversize
    if (c === 'ochiq_bojxona') return p.openCustoms
    if (c.startsWith('ombor:')) return p.warehouseClasses.includes(c.slice(6) as never)
    return true
  })
}

export const visibleSections = (p: Profile): Section[] =>
  anketa.sections
    .filter((s) => conditionHolds(s.condition, p))
    .map((s) => ({ ...s, bands: s.bands.filter((b) => conditionHolds(b.condition, p)) }))
    .filter((s) => s.bands.length > 0)

export const visibleBands = (p: Profile): Band[] => visibleSections(p).flatMap((s) => s.bands)

export const isAnswered = (a: Answer | undefined) => {
  if (!a) return false
  const v = a.value
  if (Array.isArray(v)) return v.length > 0
  return v !== '' && v !== null && v !== undefined
}

export type Check = 'ok' | 'fail' | 'na' | null

/** Avtomatik tekshiruv: raqamli chegaralar va "mavjud emas" javoblari. */
export function checkItem(item: Item, a: Answer | undefined, p: Profile, optional = false): Check {
  if (!isAnswered(a)) return null
  const v = a!.value
  if (v === 'na') return 'na'
  if (item.input.kind === 'yesno') return v === 'bor' ? 'ok' : optional ? 'na' : 'fail'
  if (item.input.kind === 'number') {
    const n = Number(v)
    if (Number.isNaN(n)) return null
    const min = item.input.minByType && p.type ? item.input.minByType[p.type] : item.input.min
    if (min !== undefined && n < min) return 'fail'
    if (item.input.max !== undefined && n > item.input.max) return 'fail'
    return min !== undefined || item.input.max !== undefined ? 'ok' : null
  }
  return null
}

export const limitText = (item: Item, p: Profile): string | null => {
  if (item.input.kind !== 'number') return null
  const min = item.input.minByType && p.type ? item.input.minByType[p.type] : item.input.min
  if (min !== undefined) return `kamida ${fmt(min)} ${item.input.unit}`
  if (item.input.max !== undefined) return `ko‘pi bilan ${fmt(item.input.max)} ${item.input.unit}`
  return null
}

export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/,/g, ',')

export function bandState(b: Band, t: Tlm) {
  const answered = b.items.filter((i) => isAnswered(t.answers[i.id])).length
  const checks = b.items.map((i) => checkItem(i, t.answers[i.id], t.profile, b.optional))
  return {
    answered,
    total: b.items.length,
    complete: answered === b.items.length,
    failed: checks.includes('fail'),
    passed: checks.filter((c) => c === 'ok').length,
  }
}

export function requiredDocIds(t: Tlm): string[] {
  const ids = new Set<string>()
  for (const b of visibleBands(t.profile)) {
    // Band "mavjud emas" yoki "tegishli emas" deb javob berilgan bo'lsa, uni tasdiqlovchi hujjat talab qilinmaydi.
    const noEvidence = b.items.every((i) => ['na', 'yoq'].includes(String(t.answers[i.id]?.value)))
    if (noEvidence || b.optional) continue
    b.docIds.forEach((d) => ids.add(d))
  }
  return anketa.documents.map((d) => d.id).filter((id) => ids.has(id))
}

export const docDone = (t: Tlm, id: string) => {
  const d = t.docs[id]
  return !!d && (d.files.length > 0 || (!!d.na && !!d.naReason?.trim()))
}

export function progress(t: Tlm) {
  const bands = visibleBands(t.profile)
  const items = bands.flatMap((b) => b.items.map((i) => ({ i, b })))
  const answered = items.filter(({ i }) => isAnswered(t.answers[i.id])).length
  const required = items.filter(({ b }) => !b.optional)
  const requiredAnswered = required.filter(({ i }) => isAnswered(t.answers[i.id])).length
  const checks = items.map(({ i, b }) => checkItem(i, t.answers[i.id], t.profile, b.optional))
  const evaluated = checks.filter((c) => c === 'ok' || c === 'fail').length
  const ok = checks.filter((c) => c === 'ok').length
  const docs = requiredDocIds(t)
  const docsDone = docs.filter((d) => docDone(t, d)).length
  const photosDone = anketa.photos.filter((ph) => (t.photos[ph.id]?.length ?? 0) > 0).length
  const profileDone = t.profile.type !== null
  const totalUnits = required.length + docs.length + anketa.photos.length + 1
  const doneUnits = requiredAnswered + docsDone + photosDone + (profileDone ? 1 : 0)
  return {
    bands: bands.length,
    items: items.length,
    answered,
    requiredItems: required.length,
    requiredAnswered,
    docs: docs.length,
    docsDone,
    photos: anketa.photos.length,
    photosDone,
    profileDone,
    failed: checks.filter((c) => c === 'fail').length,
    compliance: evaluated ? Math.round((ok / evaluated) * 100) : null,
    percent: profileDone ? Math.round((doneUnits / totalUnits) * 100) : 0,
  }
}

export const allBandCount = allBands.length

/** TLM tahrirlay oladimi: to'ldirish bosqichida hammasi, qaytarilganda faqat qaytarilgan bandlar. */
export const canEditProfile = (t: Tlm) => t.status === 'yangi' || t.status === 'toldirilmoqda'
export function canEditBand(t: Tlm, n: number) {
  if (canEditProfile(t)) return true
  return t.status === 'qaytarildi' && t.reviews[n]?.status === 'qaytarildi'
}
export const returnedBands = (t: Tlm) => visibleBands(t.profile).filter((b) => t.reviews[b.n]?.status === 'qaytarildi').map((b) => b.n)
export function canEditDoc(t: Tlm, docId: string) {
  if (canEditProfile(t)) return true
  if (t.status !== 'qaytarildi') return false
  return visibleBands(t.profile).some((b) => t.reviews[b.n]?.status === 'qaytarildi' && b.docIds.includes(docId))
}
export const canEditPhotos = (t: Tlm) => canEditProfile(t) || t.status === 'qaytarildi'

/** Profilga tegishli bo'lmagan (yashirin) bandlar javoblarini olib tashlaydi — yuborishdan oldin. */
export function withoutHiddenAnswers(t: Tlm): Tlm {
  const keep = new Set(visibleBands(t.profile).flatMap((b) => b.items.map((i) => i.id)))
  const answers = Object.fromEntries(Object.entries(t.answers).filter(([k]) => keep.has(k)))
  return { ...t, answers }
}

/** Talabga mos kelmagan bandlar (yakuniy xulosa uchun). */
export function failedBands(t: Tlm) {
  return visibleBands(t.profile).filter((b) => b.items.some((i) => checkItem(i, t.answers[i.id], t.profile, b.optional) === 'fail'))
}
