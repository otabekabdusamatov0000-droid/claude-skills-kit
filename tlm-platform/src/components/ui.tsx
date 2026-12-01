import type { ReactNode } from 'react'
import type { TlmStatus } from '../api/types'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

export const btn = {
  primary: 'inline-flex items-center justify-center gap-2 rounded-md bg-accent px-3.5 py-2 text-sm font-semibold text-accent-fg hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed',
  ghost: 'inline-flex items-center justify-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-sm font-medium text-fg hover:bg-surface-2 disabled:opacity-40',
  quiet: 'inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-accent hover:bg-accent-soft',
}

export const STATUS: Record<TlmStatus, { label: string; cls: string }> = {
  yangi: { label: 'Havola yuborilgan', cls: 'bg-surface-2 text-muted' },
  toldirilmoqda: { label: 'To‘ldirilmoqda', cls: 'bg-accent-soft text-accent' },
  yuborildi: { label: 'Yuborildi', cls: 'bg-warn-soft text-warn' },
  tekshiruvda: { label: 'Tekshiruvda', cls: 'bg-warn-soft text-warn' },
  qaytarildi: { label: 'Qaytarildi', cls: 'bg-bad-soft text-bad' },
  tasdiqlandi: { label: 'Tasdiqlandi', cls: 'bg-ok-soft text-ok' },
}

export function StatusPill({ status }: { status: TlmStatus }) {
  const s = STATUS[status]
  return <span className={cx('inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold', s.cls)}>{s.label}</span>
}

export function Bar({ value, tone = 'accent' }: { value: number; tone?: 'accent' | 'ok' | 'warn' | 'bad' }) {
  const color = { accent: 'bg-accent', ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad' }[tone]
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={cx('h-full rounded-full transition-[width] duration-300', color)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('rounded-lg border border-line bg-surface', className)}>{children}</div>
}

export const fmtSize = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`)
export const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '—'
