import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function TopBar({ children, home = '/' }: { children?: ReactNode; home?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
        <Link to={home} className="flex items-center gap-2.5">
          <Mark />
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-extrabold">TLM Xatlov</span>
            <span className="block text-[11px] text-muted">Transport vazirligi</span>
          </span>
        </Link>
        <div className="ml-auto flex min-w-0 items-center gap-3">{children}</div>
      </div>
    </header>
  )
}

/** Belgi: konteyner kesimi — TLMning asosiy birligi. */
function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <rect x="1" y="7" width="28" height="16" rx="2.5" fill="var(--accent)" />
      {[6, 11, 16, 21].map((x) => <rect key={x} x={x} y="10" width="2.2" height="10" rx="1" fill="var(--accent-fg)" opacity="0.85" />)}
      <rect x="1" y="7" width="28" height="3" rx="1.5" fill="var(--fg)" opacity="0.18" />
    </svg>
  )
}

export function DemoBanner() {
  return (
    <div className="border-b border-warn/30 bg-warn-soft px-4 py-1.5 text-center text-xs text-warn">
      Prototip: ko‘rsatilgan TLMlar va javoblar namunaviy. Ma’lumotlar faqat shu brauzerda saqlanadi.
    </div>
  )
}
