import type { Item } from '../data/schema'
import type { Answer, Profile, YesNo } from '../api/types'
import { cx } from './ui'
import { limitText } from '../lib/rules'

const YESNO: { v: YesNo; label: string }[] = [
  { v: 'bor', label: 'Mavjud' },
  { v: 'yoq', label: 'Mavjud emas' },
  { v: 'na', label: 'Tegishli emas' },
]

type Props = { item: Item; answer?: Answer; profile: Profile; onChange: (a: Answer | undefined) => void; readOnly?: boolean }

export function ItemInput({ item, answer, profile, onChange, readOnly }: Props) {
  const inp = item.input
  const v = answer?.value
  const set = (value: Answer['value']) => onChange({ ...answer, value })
  const id = `q-${item.id}`

  if (inp.kind === 'yesno') {
    return (
      <div role="radiogroup" aria-labelledby={`${id}-label`} className="inline-flex flex-wrap gap-1 rounded-md bg-surface-2 p-0.5">
        {YESNO.map((o) => {
          const on = v === o.v
          const tone = o.v === 'bor' ? 'bg-ok text-surface' : o.v === 'yoq' ? 'bg-bad text-surface' : 'bg-muted text-surface'
          return (
            <button key={o.v} type="button" role="radio" aria-checked={on} disabled={readOnly}
              onClick={() => set(o.v)}
              className={cx('rounded px-2.5 py-1 text-xs font-semibold transition-colors', on ? tone : 'text-muted hover:text-fg', readOnly && !on && 'opacity-50')}>
              {o.label}
            </button>
          )
        })}
      </div>
    )
  }

  if (inp.kind === 'multi') {
    const arr = Array.isArray(v) ? v : []
    return (
      <div className="flex flex-wrap gap-1.5">
        {inp.options.map((o) => {
          const on = arr.includes(o)
          return (
            <button key={o} type="button" aria-pressed={on} disabled={readOnly}
              onClick={() => set(on ? arr.filter((x) => x !== o) : [...arr, o])}
              className={cx('rounded-full border px-2.5 py-1 text-xs font-medium', on ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:text-fg')}>
              {o}
            </button>
          )
        })}
      </div>
    )
  }

  if (inp.kind === 'number') {
    const limit = limitText(item, profile)
    return (
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center overflow-hidden rounded-md border border-line bg-surface focus-within:border-accent">
          <input id={id} type="number" inputMode="decimal" step="any" readOnly={readOnly}
            value={v === undefined || v === '' ? '' : String(v)}
            min={0}
            onChange={(e) => {
              if (e.target.value === '') return onChange(undefined)
              const n = Number(e.target.value)
              if (n >= 0) set(n)
            }}
            className="num w-32 bg-transparent px-2.5 py-1.5 text-sm outline-none" />
          <span className="border-l border-line bg-surface-2 px-2 py-1.5 text-xs text-muted">{inp.unit}</span>
        </div>
        {limit && <span className="text-xs text-muted">Talab: {limit}</span>}
        {answer?.source && <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[11px] font-semibold text-accent">{answer.source}dan olindi</span>}
      </div>
    )
  }

  return (
    <input id={id} type="text" readOnly={readOnly} placeholder={inp.placeholder}
      value={typeof v === 'string' ? v : ''}
      onChange={(e) => (e.target.value === '' ? onChange(undefined) : set(e.target.value))}
      className="w-full max-w-xl rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-accent" />
  )
}
