import type { Api, FileMeta, Tlm } from './types'
import { seedTlms, uid } from './seed'
import { emptyProfile } from '../lib/rules'

const KEY = 'tlm-platform:v2'

function load(): Tlm[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Tlm[]
  } catch { /* saqlash imkonsiz — namunaviy ma'lumot bilan davom etamiz */ }
  const seeded = seedTlms()
  persist(seeded)
  return seeded
}

function persist(list: Tlm[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch { /* e'tiborsiz */ }
}

let cache: Tlm[] | null = null
const previews = new Map<string, string>()
/** Joriy seansda yuklangan rasmlar uchun ko'rish havolasi (backend bo'lmagani uchun faqat xotirada). */
export const previewUrl = (fileId: string) => previews.get(fileId)
const db = () => (cache ??= load())

/** Vaqtinchalik backend: ma'lumotlar brauzerda saqlanadi. Haqiqiy API tayyor bo'lgach, shu interfeys almashtiriladi. */
export const mockApi: Api = {
  async listTlms() { return structuredClone(db()) },
  async getTlm(id) { return structuredClone(db().find((t) => t.id === id) ?? null) },
  async saveTlm(tlm) {
    const next = { ...tlm, updatedAt: new Date().toISOString() }
    cache = db().map((t) => (t.id === tlm.id ? next : t))
    persist(cache)
    return structuredClone(next)
  },
  async createTlm(input) {
    const t: Tlm = {
      ...input, id: uid(), status: 'yangi', inviteToken: uid() + uid(), profile: emptyProfile(),
      answers: {}, docs: {}, photos: {}, reviews: {}, notes: {}, resubmitted: [], updatedAt: new Date().toISOString(),
      history: [{ at: new Date().toISOString(), actor: 'vazirlik', action: 'TLM qo‘shildi, havola yuborildi' }],
    }
    cache = [t, ...db()]
    persist(cache)
    return structuredClone(t)
  },
  async uploadFile(file: File): Promise<FileMeta> {
    // TODO(backend): faylni saqlash joyi keyin hal qilinadi; hozir faqat metama'lumot.
    const id = uid()
    if (file.type.startsWith('image/')) previews.set(id, URL.createObjectURL(file))
    return { id, name: file.name, size: file.size, type: file.type, uploadedAt: new Date().toISOString() }
  },
  async resetDemo() {
    cache = seedTlms()
    persist(cache)
  },
}
