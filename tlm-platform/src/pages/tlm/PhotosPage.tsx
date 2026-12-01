import { ImageIcon } from 'lucide-react'
import { anketa } from '../../data/schema'
import { previewUrl } from '../../api'
import { FilePicker } from '../../components/FilePicker'
import { Card } from '../../components/ui'
import { useTlmCtx } from './TlmShell'
import { canEditPhotos } from '../../lib/rules'

export function PhotosPage() {
  const { tlm, update } = useTlmCtx()
  const ro = !canEditPhotos(tlm)
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-extrabold">Fotosuratlar</h1>
        <p className="max-w-2xl text-sm text-muted">Har bir hudud bo‘yicha kamida bitta umumiy ko‘rinish va bitta yaqin suratni yuklang. Telefonda olingan surat bo‘lsa, joylashuv va sana fayl ichida saqlanadi.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {anketa.photos.map((ph) => {
          const files = tlm.photos[ph.id] ?? []
          return (
            <Card key={ph.id} className="flex flex-col gap-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[15px] font-bold">{ph.title}</h2>
                <span className="num text-xs text-muted">{files.length} ta</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {files.slice(0, 3).map((f) => {
                  const url = previewUrl(f.id)
                  return url
                    ? <img key={f.id} src={url} alt={f.name} className="aspect-[4/3] w-full rounded-md object-cover" />
                    : <div key={f.id} className="grid aspect-[4/3] place-items-center rounded-md bg-surface-2 text-muted"><ImageIcon size={18} /></div>
                })}
                {files.length === 0 && <div className="col-span-3 grid aspect-[12/3] place-items-center rounded-md border border-dashed border-line text-xs text-muted">Surat yuklanmagan</div>}
              </div>
              <FilePicker accept="image/*" label="Surat qo‘shish" compact files={files} readOnly={ro}
                onChange={(next) => update((t) => ({ ...t, photos: { ...t.photos, [ph.id]: next } }))} />
            </Card>
          )
        })}
      </div>
    </div>
  )
}
