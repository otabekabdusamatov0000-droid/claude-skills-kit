import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, CircleDashed } from 'lucide-react'
import { anketa, docById } from '../../data/schema'
import type { DocEntry } from '../../api/types'
import { FilePicker } from '../../components/FilePicker'
import { cx } from '../../components/ui'
import { canEditDoc, docDone, requiredDocIds, visibleBands, visibleSections } from '../../lib/rules'
import { useTlmCtx } from './TlmShell'

export function DocumentsPage() {
  const { tlm, update } = useTlmCtx()
  const [params] = useSearchParams()
  const focus = params.get('doc')
  const ids = requiredDocIds(tlm)
  const bands = visibleBands(tlm.profile)
  const sectionOf = new Map(visibleSections(tlm.profile).flatMap((s) => s.bands.map((b) => [b.n, s.id] as const)))
  const groups = Object.entries(anketa.docGroups)
    .map(([g, title]) => ({ g, title, docs: ids.filter((id) => docById.get(id)?.group === g) }))
    .filter((x) => x.docs.length)
  const done = ids.filter((id) => docDone(tlm, id)).length

  useEffect(() => {
    if (focus) document.getElementById(`doc-${focus}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [focus])

  const setDoc = (id: string, patch: Partial<DocEntry>) =>
    update((t) => ({ ...t, docs: { ...t.docs, [id]: { ...(t.docs[id] ?? { files: [] }), ...patch } } }))

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold">Hujjatlar</h1>
          <p className="max-w-2xl text-sm text-muted">Har bir hujjat bir marta yuklanadi va u tasdiqlaydigan barcha bandlarga bog‘lanadi. Ro‘yxat profilingizga qarab tuzilgan.</p>
        </div>
        <p className="num text-sm text-muted">{done} / {ids.length} yuklangan</p>
      </div>
      {tlm.status === 'qaytarildi' && <p className="rounded-md bg-bad-soft px-3 py-2 text-sm text-bad">Faqat qaytarilgan bandlarga tegishli hujjatlarni almashtirish mumkin.</p>}

      {groups.map(({ g, title, docs }) => (
        <section key={g} className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</h2>
          <div className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface">
            {docs.map((id) => {
              const d = docById.get(id)!
              const entry = tlm.docs[id]
              const ok = docDone(tlm, id)
              const covers = bands.filter((b) => b.docIds.includes(id))
              const ro = !canEditDoc(tlm, id)
              return (
                <div key={id} id={`doc-${id}`} className={cx('flex flex-col gap-3 p-4 md:flex-row md:items-start', focus === id && 'bg-accent-soft/60')}>
                  <div className="flex min-w-0 flex-1 gap-3">
                    {ok ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-ok" /> : <CircleDashed size={18} className="mt-0.5 shrink-0 text-muted" />}
                    <div className="flex min-w-0 flex-col gap-1">
                      <p className="font-semibold leading-snug">{d.title}</p>
                      <p className="text-xs text-muted">
                        Tasdiqlaydi: {covers.map((b, i) => (
                          <span key={b.n}>{i > 0 && ', '}<Link className="num underline decoration-line underline-offset-2 hover:text-accent" to={`../bolim/${sectionOf.get(b.n)}`}>{b.n}</Link></span>
                        ))}-band{covers.length > 1 ? 'lar' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex w-full flex-col gap-2 md:w-[360px] md:shrink-0">
                    {!entry?.na && <FilePicker files={entry?.files ?? []} readOnly={ro} onChange={(files) => setDoc(id, { files })} />}
                    {!ro && (
                      <label className="flex items-center gap-2 text-xs text-muted">
                        <input type="checkbox" className="accent-[var(--accent)]" checked={!!entry?.na} onChange={() => setDoc(id, { na: !entry?.na })} />
                        Bu hujjat mavjud emas
                      </label>
                    )}
                    {entry?.na && (
                      <textarea readOnly={ro} rows={2} placeholder="Sababini yozing (majburiy)" value={entry.naReason ?? ''}
                        onChange={(e) => setDoc(id, { naReason: e.target.value })}
                        className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
