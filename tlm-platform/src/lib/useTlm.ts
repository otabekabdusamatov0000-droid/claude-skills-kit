import { useCallback, useEffect, useRef, useState } from 'react'
import { api, type Tlm } from '../api'

/** TLM yozuvini yuklaydi; har o'zgarish 400 ms dan keyin avtomatik saqlanadi. */
export function useTlm(id: string | undefined) {
  const [tlm, setTlm] = useState<Tlm | null>(null)
  const [loading, setLoading] = useState(true)
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const latest = useRef<Tlm | null>(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    if (id) void api.getTlm(id).then((t) => { if (alive) { setTlm(t); latest.current = t; setLoading(false) } })
    return () => { alive = false }
  }, [id])

  const flush = useCallback(async () => {
    window.clearTimeout(timer.current)
    if (!latest.current) return
    const saved = await api.saveTlm(latest.current)
    setSavedAt(saved.updatedAt)
  }, [])

  const update = useCallback((fn: (t: Tlm) => Tlm) => {
    setTlm((prev) => {
      if (!prev) return prev
      const next = fn(prev)
      latest.current = next
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => void flush(), 400)
      return next
    })
  }, [flush])

  useEffect(() => () => { window.clearTimeout(timer.current); if (latest.current) void api.saveTlm(latest.current) }, [])

  return { tlm, loading, update, flush, savedAt }
}

export type TlmCtx = ReturnType<typeof useTlm> & { tlm: Tlm }
