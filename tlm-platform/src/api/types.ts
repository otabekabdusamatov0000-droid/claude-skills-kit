export type TlmType = 'xalqaro' | 'hududiy'
export type WarehouseClass = 'A+' | 'A' | 'B+' | 'B' | 'S' | 'D'

export type Profile = {
  type: TlmType | null
  warehouseClasses: WarehouseClass[]
  hasRail: boolean
  hasRiver: boolean
  oversize: boolean
  openCustoms: boolean
}

export type YesNo = 'bor' | 'yoq' | 'na'
export type AnswerValue = string | number | string[] | YesNo
export type Answer = { value: AnswerValue; comment?: string; source?: string }

/** Fayl metama'lumoti. Fayl qayerda saqlanishi backend bosqichida hal qilinadi (storageKey). */
export type FileMeta = { id: string; name: string; size: number; type: string; uploadedAt: string; storageKey?: string }
export type DocEntry = { files: FileMeta[]; na?: boolean; naReason?: string }

export type ReviewStatus = 'qabul' | 'qaytarildi'
export type BandReview = { status: ReviewStatus; comment?: string; at: string }

export type TlmStatus = 'yangi' | 'toldirilmoqda' | 'yuborildi' | 'tekshiruvda' | 'qaytarildi' | 'tasdiqlandi'

export type Tlm = {
  id: string
  name: string
  stir: string
  region: string
  district: string
  contact: { person: string; phone: string }
  status: TlmStatus
  inviteToken: string
  profile: Profile
  answers: Record<string, Answer>
  docs: Record<string, DocEntry>
  photos: Record<string, FileMeta[]>
  reviews: Record<string, BandReview>
  reviewerNote?: string
  submittedAt?: string
  updatedAt: string
  isSample?: boolean
}

/** Backend bilan shartnoma. Hozir mockApi (localStorage) amalga oshiradi. */
export interface Api {
  listTlms(): Promise<Tlm[]>
  getTlm(id: string): Promise<Tlm | null>
  saveTlm(tlm: Tlm): Promise<Tlm>
  createTlm(input: Pick<Tlm, 'name' | 'stir' | 'region' | 'district' | 'contact'>): Promise<Tlm>
  /** Fayl yuklash. Hozircha faqat metama'lumot qaytaradi. */
  uploadFile(file: File): Promise<FileMeta>
  resetDemo(): Promise<void>
}
