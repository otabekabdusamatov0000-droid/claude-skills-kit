import { useRef } from 'react'
import { FileText, Image as ImageIcon, Trash2, Upload } from 'lucide-react'
import { api, type FileMeta } from '../api'
import { btn, cx, fmtSize } from './ui'

type Props = {
  files: FileMeta[]
  onChange: (files: FileMeta[]) => void
  accept?: string
  label?: string
  compact?: boolean
  readOnly?: boolean
}

export function FilePicker({ files, onChange, accept, label = 'Fayl yuklash', compact, readOnly }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  const add = async (list: FileList | null) => {
    if (!list?.length) return
    const metas = await Promise.all(Array.from(list).map((f) => api.uploadFile(f)))
    onChange([...files, ...metas])
  }
  return (
    <div className="flex flex-col gap-2">
      {files.length > 0 && (
        <ul className="flex flex-col gap-1">
          {files.map((f) => (
            <li key={f.id} className="flex min-w-0 items-center gap-2 rounded-md bg-surface-2 px-2.5 py-1.5 text-sm">
              {f.type.startsWith('image/') ? <ImageIcon size={15} className="shrink-0 text-muted" /> : <FileText size={15} className="shrink-0 text-muted" />}
              <span className="min-w-0 flex-1 truncate">{f.name}</span>
              <span className="num shrink-0 text-xs text-muted">{fmtSize(f.size)}</span>
              {!readOnly && (
                <button type="button" aria-label={`${f.name} faylini o‘chirish`} className="shrink-0 rounded p-1 text-muted hover:bg-bad-soft hover:text-bad"
                  onClick={() => onChange(files.filter((x) => x.id !== f.id))}>
                  <Trash2 size={14} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {!readOnly && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); void add(e.dataTransfer.files) }}
          className={cx(compact ? '' : 'rounded-md border border-dashed border-line p-3')}
        >
          <input ref={ref} type="file" multiple accept={accept} className="hidden" onChange={(e) => { void add(e.target.files); e.target.value = '' }} />
          <button type="button" className={compact ? btn.quiet : btn.ghost} onClick={() => ref.current?.click()}>
            <Upload size={15} /> {label}
          </button>
          {!compact && <span className="ml-3 text-xs text-muted">yoki faylni shu yerga tashlang · PDF, JPG, PNG</span>}
        </div>
      )}
    </div>
  )
}
