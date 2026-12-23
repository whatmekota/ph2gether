import type { View } from '../src/session.ts'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { railStatus } from '../src/rail.ts'

const view = (over: Partial<View>): View => ({
  phase: 'connected',
  partnerName: null,
  verifiedHere: true,
  verifiedThere: true,
  mine: { p: 'off' },
  theirs: { p: 'off' },
  ...over,
} as View)

test('the rail says nothing with no room, and waits with one', () => {
  assert.equal(railStatus(view({ phase: 'idle' })), null)
  assert.equal(railStatus(view({ phase: 'waiting' }))?.tone, 'busy')
  assert.equal(railStatus(view({ phase: 'lost' }))?.tone, 'warn')
})

test('an unverified room is never shown as fine', () => {
  for (const [here, there] of [[false, false], [true, false], [false, true]]) {
    const s = railStatus(view({ verifiedHere: here, verifiedThere: there }))
    assert.deepEqual([s?.text, s?.tone], ['Not verified', 'warn'])
  }
  assert.deepEqual(railStatus(view({})), { text: 'Connected', tone: 'ok' })
})

test('a partner in control comes before everything else', () => {
  const s = railStatus(view({ partnerName: 'Sam', mine: { p: 'granted', id: 'g1', powers: ['edge', 'intensity'] } }))
  assert.equal(s?.text, 'Sam has control')
  assert.equal(s?.tone, 'warn')
  assert.ok(s?.detail)
  assert.equal(railStatus(view({ mine: { p: 'asked', powers: ['edge'] } }))?.text, 'Your partner asks for control')
})
