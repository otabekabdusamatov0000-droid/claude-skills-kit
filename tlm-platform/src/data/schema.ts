import raw from './anketa.json'

export type InputSpec =
  | { kind: 'text'; placeholder?: string }
  | { kind: 'yesno' }
  | { kind: 'multi'; options: string[] }
  | { kind: 'number'; unit: string; min?: number; max?: number; minByType?: Record<string, number>; rule?: string }

export type Item = { id: string; text: string; input: InputSpec }
export type Band = {
  n: number
  title?: string
  legal: string
  docsHint: string
  docIds: string[]
  condition: string | null
  optional: boolean
  items: Item[]
}
export type Section = { id: string; title: string; condition: string | null; bands: Band[] }
export type DocType = { id: string; title: string; group: string }
export type PhotoType = { id: string; title: string }

type Anketa = {
  source: string
  legalNote: string
  sections: Section[]
  documents: DocType[]
  docGroups: Record<string, string>
  photos: PhotoType[]
}

export const anketa = raw as unknown as Anketa
export const allBands: Band[] = anketa.sections.flatMap((s) => s.bands)
export const bandByN = new Map(allBands.map((b) => [b.n, b]))
export const docById = new Map(anketa.documents.map((d) => [d.id, d]))
export const bandLabel = (b: Band) => b.title ?? b.items[0]?.text ?? ''
