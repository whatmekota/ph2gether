import type { Together } from './session'
import type { PluginContext } from './types'
import { powersText } from './control'
import { h } from './dom'
import { railStatus } from './rail'

/**
 * While a partner controls this session (or asks to), a pill at the top of
 * the window says so, whatever playhound shows and whether the Together
 * panel is open or not, with the one click that takes control back.
 *
 * playhound has no place for a plugin's status outside its panel and the
 * video overlay (which shows only on the full-size player), so the pill is
 * the plugin's own element on the page, removed when the plugin goes.
 */
export function mountIndicator(t: Together, ctx: PluginContext): () => void {
  // One element, kept while it shows: its words change in place, so the
  // button stays under the pointer when the list of powers changes.
  const dot = h('i', { class: 'p2g-live-dot' })
  const head = h('b', {})
  const more = h('span', {})
  const button = h('button', {
    class: 'p2g-pill-btn',
    type: 'button',
    onclick: () => {
      if (t.view.mine.p === 'granted')
        t.takeBack()
      else
        ctx.ui.openPanel()
    },
  })
  const el = h('div', { 'class': 'p2g-pill', 'role': 'status', 'aria-live': 'polite' }, dot, h('span', { class: 'p2g-pill-text' }, head, more), button)
  let sig = ''
  let rail = ''

  const words = (e: HTMLElement, text: string) => {
    if (e.textContent !== text)
      e.textContent = text
  }

  function render() {
    const v = t.view
    // The rail button says the same with the panel closed.
    const st = railStatus(v)
    const key = JSON.stringify(st)
    if (key !== rail) {
      rail = key
      ctx.ui.status(st)
    }

    const s = v.mine
    const show = v.phase !== 'idle' && (s.p === 'granted' || s.p === 'asked')
    const next = show ? JSON.stringify([s, v.partnerName]) : ''
    if (next === sig)
      return
    sig = next
    if (!show) {
      el.remove()
      return
    }
    const name = v.partnerName ?? 'Your partner'
    const granted = s.p === 'granted'
    el.dataset.s = granted ? 'owned' : 'asked'
    dot.hidden = !granted
    words(head, granted ? `${name} has control` : `${name} asks to control your session`)
    words(more, granted ? ` · ${powersText(s.powers)}` : '')
    words(button, granted ? 'Take back' : 'Answer')
    // Appended only when it wasn't there: that is when it slides in.
    if (!el.isConnected)
      document.body.append(el)
  }

  const off = t.onUpdate(render)
  render()
  return () => {
    off()
    el.remove()
    ctx.ui.status(null)
  }
}
