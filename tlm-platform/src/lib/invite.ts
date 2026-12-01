import type { Tlm } from '../api/types'

export const inviteLink = (t: Tlm) => `${location.origin}${location.pathname}#/tlm/${t.id}?t=${t.inviteToken}`
