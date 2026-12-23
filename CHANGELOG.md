# Changelog

## 0.3.2

Works with playhound 2.2.8 and newer, as before. Nothing changed in pairing, the emoji check or what a partner may do.

- **Sliders show a filled track** in partner control, like every slider in playhound.
- **The check card folds away** to one row (the emojis, small, and "Verified ✓") once you both confirmed. Until then it stays as large as before.
- **The "has control" pill** slides in, stays one element (the button no longer moves from under the pointer when the powers change) and keeps clear of a phone's status bar.
- **A status on the rail button**: waiting, connected, not verified, your partner dropped out, or that your partner has (or asks for) control.

## 0.3.1

Works with playhound 2.2.8 and newer; the fix matters from playhound 2.4.3 on.

- Partner control: after the owner presses Stop, the partner's strokes wait for their Start instead of being refused for the rest of the session. From playhound 2.4.3 a Stop ends a plugin's hold on the stroke generator; ph2gether took that as the owner taking the strokes back by hand. The remote now says "They stopped the motion: strokes wait until they press Start", and a stroke after the owner's Start takes the generator again.
- Owners picking another motion source by hand still keep it, as before, and panic is still told as panic.
- A partner on 0.3.0 or older hears a Stop as "They took the strokes back by hand", the nearest it knows; everything else between the versions is unchanged.

## 0.3.0

Plugin API 7. Needs playhound 2.2.8, on both sides.

- Achievements of its own, in Stats → Achievements: your first time together, a verified room, handing your partner the controls, taking theirs, an hour together in one room, and getting together on ten different days.
- `src/types.ts` from playhound 2.2.8.
- Nothing changes between the two apps: a partner on 0.2 connects and hands over control as before.

## 0.2.0

Partner control. Needs playhound 2.2, on both sides.

- Hand your partner the controls of your own session: edges and intensity to start with, and if you tick them, what plays and the stroke generator. Either of you can ask or offer; nothing happens until the device's owner says yes. Both of you can control each other at once.
- The partner gets a small remote in the panel, with your session as it is: intensity, what comes through, the edge's countdown, what's playing.
- While someone has control, a pill at the top of the window says who and what, with **Take back**. Also in the panel and the command palette.
- Your limits hold: the intensity ramps and stops at your limit for plugins, strokes stay under your speed ceiling, and turning the knob yourself wins.
- Take back, panic on either side, leaving or a lost connection end it at once. The knob eases back to where you had it, and the stroke generator goes back to your settings, stopped. After a panic the knob only goes down.
- Commands are rate-limited on the receiving side.
- Only in a verified room: the emoji check is the only proof of who you'd be handing it to.
- An older ph2gether on the other side: together mode works as before, and the panel says partner control needs 0.2 on both.
- **Your name, for your partner**, in the settings: what their side calls you.

## 0.1.1

- A chat beside the sync, mostly for swapping links to a video one of you doesn't have.
- Plainer words on both sides about who leads and what follows.
- No more **Use their script**: swap a link in the chat instead.

## 0.1.0

First release. Needs playhound 2.0.

- Invite with a room code, join by pasting it. Two people per room; reconnects after brief drops.
- Direct, encrypted WebRTC between the two apps. Signalling over public Nostr relays, or BitTorrent trackers or MQTT brokers (settings).
- Five verification emojis from both connection certificates, to compare out loud.
- The guest follows the host: the same file (found by its content), play, pause, seek and speed. Drift over a quarter of a second is put back.
- No file? Use the host's script over a video of your own.
- Optional shared control: the guest can play, pause and seek for both.
- Panic stays local and pauses your partner too. A dropped connection pauses the guest.
