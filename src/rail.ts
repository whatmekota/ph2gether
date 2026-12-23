import type { View } from './session'
import type { PluginStatus } from './types'
import { powersText } from './control'

/**
 * The short line on the plugin's rail button (ui.status), so the state shows
 * with the panel closed. A partner in control, or an unverified room, is
 * said first: those are the ones not to miss.
 */
export function railStatus(v: View): PluginStatus | null {
  const name = v.partnerName ?? 'Your partner'
  switch (v.phase) {
    case 'idle':
      return null
    case 'starting':
    case 'waiting':
      return { text: 'Waiting for your partner', tone: 'busy' }
    case 'lost':
      return { text: 'Your partner dropped out', tone: 'warn', detail: 'Waiting for them to come back' }
    case 'connected':
      if (v.mine.p === 'granted')
        return { text: `${name} has control`, tone: 'warn', detail: powersText(v.mine.powers) }
      if (v.mine.p === 'asked')
        return { text: `${name} asks for control`, tone: 'warn' }
      if (!(v.verifiedHere && v.verifiedThere))
        return { text: 'Not verified', tone: 'warn', detail: 'Compare the emojis in the Together panel' }
      if (v.theirs.p === 'granted')
        return { text: `You control ${v.partnerName ?? 'your partner'}'s session`, tone: 'ok' }
      return { text: 'Connected', tone: 'ok' }
  }
}
