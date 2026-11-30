// ============================================================
// BANANA GAME — CUTE AUDIO ENGINE
// Pure Web Audio API — No external audio assets needed!
// Synthesizes cute bubble pops, squeaks, munches, sparkles, and boings.
// ============================================================

let audioCtx = null

export function stopAllAudio() {
  if (audioCtx && audioCtx.state !== 'closed') {
    try {
      audioCtx.suspend()
    } catch (e) {
      console.warn('Audio suspend error:', e)
    }
  }
}

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (AC) audioCtx = new AC()
  }
  if (audioCtx?.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

// Pentatonic scale frequencies for digits 0-9 (C5, D5, E5, G5, A5, C6, D6, E6, G6, A6)
const PENTATONIC_DIGITS = [
  523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.51, 1567.98, 1760.0,
]

// ============================================================
// CUTE SOUND EFFECTS SUITE
// ============================================================

/**
 * 1. CUTE BUBBLE POP / BLOOP
 * Pitch-bends quickly like a gentle popping water bubble.
 * Can be tuned to specific digits (0-9) for a musical xylophone effect.
 */
export function playCutePop(digit = null, enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  let freq = 680 + (Math.random() * 80 - 40)
  if (digit !== null && digit !== undefined && !isNaN(Number(digit))) {
    const idx = Math.abs(Number(digit)) % 10
    freq = PENTATONIC_DIGITS[idx]
  }

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'

  // Cute bubble envelope: snappy ramp up, then settle
  osc.frequency.setValueAtTime(freq * 0.75, t)
  osc.frequency.exponentialRampToValueAtTime(freq * 1.35, t + 0.02)
  osc.frequency.exponentialRampToValueAtTime(freq, t + 0.06)

  gain.gain.setValueAtTime(0.001, t)
  gain.gain.exponentialRampToValueAtTime(0.18, t + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.1)
}

/**
 * 2. CUTE BANANA SQUEAK
 * Classic plush / rubber toy squeak for Benny the Banana mascot.
 */
export function playBananaSqueak(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  // Upward squeeze chirp
  const osc1 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  osc1.type = 'sine'
  osc1.frequency.setValueAtTime(850, t)
  osc1.frequency.exponentialRampToValueAtTime(1950, t + 0.08)

  gain1.gain.setValueAtTime(0.001, t)
  gain1.gain.exponentialRampToValueAtTime(0.2, t + 0.02)
  gain1.gain.exponentialRampToValueAtTime(0.01, t + 0.08)

  osc1.connect(gain1)
  gain1.connect(ctx.destination)
  osc1.start(t)
  osc1.stop(t + 0.09)

  // Gentle release chirp
  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(1750, t + 0.085)
  osc2.frequency.exponentialRampToValueAtTime(1150, t + 0.16)

  gain2.gain.setValueAtTime(0.001, t + 0.085)
  gain2.gain.exponentialRampToValueAtTime(0.15, t + 0.105)
  gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.17)

  osc2.connect(gain2)
  gain2.connect(ctx.destination)
  osc2.start(t + 0.085)
  osc2.stop(t + 0.18)
}

/**
 * 3. CUTE BANANA MUNCH / NOM-NOM
 * Playful cartoon eating chomp sound when gathering bananas or scoring points.
 */
export function playCuteNom(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  // Two quick chomps ("nom... nom!")
  const chomps = [
    { fStart: 560, fEnd: 260, startT: 0, dur: 0.07 },
    { fStart: 680, fEnd: 300, startT: 0.08, dur: 0.08 },
  ]

  chomps.forEach(({ fStart, fEnd, startT, dur }) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(fStart, t + startT)
    osc.frequency.exponentialRampToValueAtTime(fEnd, t + startT + dur)

    gain.gain.setValueAtTime(0.001, t + startT)
    gain.gain.exponentialRampToValueAtTime(0.2, t + startT + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, t + startT + dur)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t + startT)
    osc.stop(t + startT + dur + 0.01)
  })
}

/**
 * 4. CUTE SPARKLE / FAIRY CHIME
 * High crystalline sine chimes for rewards, streak bonuses, and achievements.
 */
export function playCuteSparkle(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const notes = [1174.66, 1396.91, 1760.0, 2093.0, 2637.02, 3135.96]
  const t = ctx.currentTime

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, t + idx * 0.045)

    gain.gain.setValueAtTime(0.001, t + idx * 0.045)
    gain.gain.exponentialRampToValueAtTime(0.14, t + idx * 0.045 + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.045 + 0.28)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t + idx * 0.045)
    osc.stop(t + idx * 0.045 + 0.3)
  })
}

/**
 * 5. CUTE CARTOON BOING
 * Bouncy cartoon spring sound for modal opens, avatar hops, and special actions.
 */
export function playCuteBoing(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(280, t)
  osc.frequency.exponentialRampToValueAtTime(740, t + 0.16)

  // Spring vibrato
  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.frequency.setValueAtTime(24, t)
  lfoGain.gain.setValueAtTime(36, t)
  lfoGain.gain.exponentialRampToValueAtTime(4, t + 0.28)
  lfo.connect(lfoGain)
  lfoGain.connect(osc.frequency)

  gain.gain.setValueAtTime(0.001, t)
  gain.gain.exponentialRampToValueAtTime(0.22, t + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32)

  osc.connect(gain)
  gain.connect(ctx.destination)

  lfo.start(t)
  lfo.stop(t + 0.33)
  osc.start(t)
  osc.stop(t + 0.33)
}

/**
 * 6. CUTE OOPS / SOFT BOOP-BOOP
 * Friendly, encouraging cartoon "uh-oh" instead of a harsh jarring buzzer.
 */
export function playCuteOops(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  // Note 1: gentle boop
  const osc1 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  osc1.type = 'sine'
  osc1.frequency.setValueAtTime(392, t) // G4
  gain1.gain.setValueAtTime(0.001, t)
  gain1.gain.exponentialRampToValueAtTime(0.16, t + 0.01)
  gain1.gain.exponentialRampToValueAtTime(0.01, t + 0.11)
  osc1.connect(gain1)
  gain1.connect(ctx.destination)
  osc1.start(t)
  osc1.stop(t + 0.12)

  // Note 2: soft warm slide down
  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(311.13, t + 0.12) // Eb4
  osc2.frequency.exponentialRampToValueAtTime(246.94, t + 0.28) // slide down to B3
  gain2.gain.setValueAtTime(0.001, t + 0.12)
  gain2.gain.exponentialRampToValueAtTime(0.16, t + 0.14)
  gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.32)
  osc2.connect(gain2)
  gain2.connect(ctx.destination)
  osc2.start(t + 0.12)
  osc2.stop(t + 0.33)
}

/**
 * 7. CUTE GIGGLE
 * Rapid cheerful bubbles when repeatedly tickling Benny.
 */
export function playCuteGiggle(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  ;[1250, 1480, 1380, 1650].forEach((freq, idx) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq * 0.85, t + idx * 0.05)
    osc.frequency.exponentialRampToValueAtTime(freq, t + idx * 0.05 + 0.02)

    gain.gain.setValueAtTime(0.001, t + idx * 0.05)
    gain.gain.exponentialRampToValueAtTime(0.13, t + idx * 0.05 + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.05 + 0.06)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t + idx * 0.05)
    osc.stop(t + idx * 0.05 + 0.07)
  })
}

/**
 * 8. CUTE WOODBLOCK / WATER DROPLET TICK
 * Warm gentle tick for timer countdowns.
 */
export function playCuteTick(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(1150, t)
  osc.frequency.exponentialRampToValueAtTime(750, t + 0.03)

  gain.gain.setValueAtTime(0.001, t)
  gain.gain.exponentialRampToValueAtTime(0.08, t + 0.005)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.045)
}

/**
 * 9. CUTE MUSIC BOX VICTORY
 * Sweet celebration melody with bell-like sparkle.
 */
export function playCuteVictory(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return

  const notes = [
    { f: 523.25, d: 0.08 },
    { f: 659.25, d: 0.08 },
    { f: 783.99, d: 0.08 },
    { f: 1046.5, d: 0.12 },
    { f: 1318.51, d: 0.12 },
    { f: 1567.98, d: 0.28 },
  ]

  let offset = 0
  notes.forEach(({ f, d }) => {
    const t = ctx.currentTime + offset
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(f, t)

    gain.gain.setValueAtTime(0.001, t)
    gain.gain.exponentialRampToValueAtTime(0.2, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, t + d + 0.18)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t)
    osc.stop(t + d + 0.2)
    offset += d
  })

  setTimeout(() => playCuteSparkle(enabled), offset * 1000 + 80)
}

/**
 * 10. CUTE SHOP PURCHASE
 * Bright coin ding followed by sparkle chime.
 */
export function playCutePurchase(enabled = true) {
  if (!enabled) return
  const ctx = getCtx(); if (!ctx) return
  const t = ctx.currentTime

  ;[1318.51, 1760.0].forEach((freq, idx) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, t + idx * 0.07)

    gain.gain.setValueAtTime(0.001, t + idx * 0.07)
    gain.gain.exponentialRampToValueAtTime(0.18, t + idx * 0.07 + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.07 + 0.18)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t + idx * 0.07)
    osc.stop(t + idx * 0.07 + 0.2)
  })

  setTimeout(() => playCuteSparkle(enabled), 160)
}

// ============================================================
// BACKWARD-COMPATIBLE WRAPPERS (Enhanced with Cute Sounds)
// ============================================================

export function playClick(enabled = true) {
  playCutePop(null, enabled)
}

export function playCorrect(enabled = true) {
  playCuteNom(enabled)
  setTimeout(() => playCuteSparkle(enabled), 80)
}

export function playWrong(enabled = true) {
  playCuteOops(enabled)
}

export function playLevelUp(enabled = true) {
  playCuteVictory(enabled)
}

export function playAchievement(enabled = true) {
  playBananaSqueak(enabled)
  setTimeout(() => playCuteSparkle(enabled), 100)
}

export function playPointsDing(enabled = true) {
  playCutePop(9, enabled)
}

export function playPointsBurst(enabled = true) {
  playCuteSparkle(enabled)
}

export function playLoginSuccess(enabled = true) {
  playBananaSqueak(enabled)
  setTimeout(() => playCuteVictory(enabled), 120)
}

export function playPurchase(enabled = true) {
  playCutePurchase(enabled)
}

export function playVictory(enabled = true) {
  playCuteVictory(enabled)
}

export function playTimerTick(enabled = true) {
  playCuteTick(enabled)
}
