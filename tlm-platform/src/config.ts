/** Anketani topshirish muddati (vazirlik xatida belgilanadi). */
export const DEADLINE = '2026-12-20'

export function daysLeft(today = new Date()): number {
  const end = new Date(DEADLINE + 'T23:59:59')
  return Math.ceil((end.getTime() - today.getTime()) / 864e5)
}
