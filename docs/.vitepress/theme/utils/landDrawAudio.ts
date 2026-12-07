export type LandDrawSoundKey = 'tick' | 'result'

// Explicit literal paths so scripts/check-wiki.mjs can statically track all /sounds/ assets.
export const LAND_DRAW_SOUND_PATHS: Record<LandDrawSoundKey, string> = {
  tick: '/sounds/land_draw/raffle_tick.mp3',
  result: '/sounds/land_draw/raffle_result.mp3',
}

const ALL_SOUND_KEYS = Object.keys(LAND_DRAW_SOUND_PATHS) as LandDrawSoundKey[]

export interface LandDrawAudioPlayer {
  play(key: LandDrawSoundKey, pitch?: number): void
  preload(keys?: readonly LandDrawSoundKey[]): void
  setVolume(vol01: number): void
  stopAll(): void
  dispose(): void
}

type WebAudioCtor = typeof AudioContext

interface PitchableAudioElement extends HTMLAudioElement {
  preservesPitch?: boolean
  mozPreservesPitch?: boolean
  webkitPreservesPitch?: boolean
}

function clampVolume(vol01: number): number {
  if (!Number.isFinite(vol01)) return 0
  return Math.max(0, Math.min(1, vol01))
}

function clampPitch(pitch: number): number {
  if (!Number.isFinite(pitch)) return 1
  return Math.max(0.5, Math.min(2.0, pitch))
}

function getAudioContextCtor(): WebAudioCtor | null {
  if (typeof window === 'undefined') return null
  const win = window as Window & { webkitAudioContext?: WebAudioCtor }
  return win.AudioContext || win.webkitAudioContext || null
}

function resetAudioElement(audio: HTMLAudioElement): void {
  try {
    audio.pause()
    audio.currentTime = 0
  } catch {
    // Ignore media element errors in restricted browser environments.
  }
}

export function createLandDrawAudioPlayer(
  resolvePath: (path: string) => string
): LandDrawAudioPlayer {
  let volume = 0.7
  let generation = 0
  let disposed = false
  let audioCtx: AudioContext | null = null
  let masterGain: GainNode | null = null
  const bufferCache = new Map<LandDrawSoundKey, Promise<AudioBuffer | null>>()
  const activeSources = new Set<AudioBufferSourceNode>()
  const activeFallbackAudios = new Set<HTMLAudioElement>()

  function ensureContext(): { ctx: AudioContext; gain: GainNode } | null {
    if (disposed || typeof window === 'undefined') return null
    if (audioCtx && masterGain && audioCtx.state !== 'closed') {
      return { ctx: audioCtx, gain: masterGain }
    }
    const Ctor = getAudioContextCtor()
    if (!Ctor || typeof fetch !== 'function') return null
    try {
      const ctx = new Ctor()
      const gain = ctx.createGain()
      gain.gain.value = volume
      gain.connect(ctx.destination)
      audioCtx = ctx
      masterGain = gain
      return { ctx, gain }
    } catch {
      return null
    }
  }

  function getOrLoadBuffer(
    key: LandDrawSoundKey,
    ctx: AudioContext
  ): Promise<AudioBuffer | null> {
    const cached = bufferCache.get(key)
    if (cached) return cached

    const url = resolvePath(LAND_DRAW_SOUND_PATHS[key])
    const pending = fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch sound ${url}: HTTP ${res.status}`)
        }
        return res.arrayBuffer()
      })
      .then((arrayBuf) => ctx.decodeAudioData(arrayBuf))
      .catch(() => {
        if (bufferCache.get(key) === pending) {
          bufferCache.delete(key)
        }
        return null
      })

    bufferCache.set(key, pending)
    return pending
  }

  function playFallback(key: LandDrawSoundKey, rate: number): void {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return
    if (disposed || volume <= 0) return

    const audio = new Audio(resolvePath(LAND_DRAW_SOUND_PATHS[key])) as PitchableAudioElement
    if ('preservesPitch' in audio) audio.preservesPitch = false
    if ('mozPreservesPitch' in audio) audio.mozPreservesPitch = false
    if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = false
    audio.playbackRate = rate
    audio.volume = volume

    const cleanup = () => {
      audio.removeEventListener('ended', cleanup)
      audio.removeEventListener('error', cleanup)
      activeFallbackAudios.delete(audio)
    }

    audio.addEventListener('ended', cleanup)
    audio.addEventListener('error', cleanup)
    activeFallbackAudios.add(audio)

    const playPromise = audio.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => cleanup())
    }
  }

  function preload(keys: readonly LandDrawSoundKey[] = ALL_SOUND_KEYS): void {
    if (typeof window === 'undefined' || disposed || volume <= 0) return
    const engine = ensureContext()
    if (!engine) return
    for (const key of keys) {
      void getOrLoadBuffer(key, engine.ctx)
    }
  }

  function setVolume(vol01: number): void {
    volume = clampVolume(vol01)
    if (typeof window === 'undefined') return
    if (masterGain) {
      masterGain.gain.value = volume
    }
    for (const audio of activeFallbackAudios) {
      audio.volume = volume
    }
  }

  function play(key: LandDrawSoundKey, pitch = 1): void {
    if (typeof window === 'undefined' || disposed || volume <= 0) return
    const rate = clampPitch(pitch)
    const engine = ensureContext()
    if (!engine) {
      playFallback(key, rate)
      return
    }

    const { ctx, gain } = engine
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
    }

    const playGen = generation
    void getOrLoadBuffer(key, ctx).then((buffer) => {
      if (!buffer || disposed || playGen !== generation || volume <= 0 || ctx.state === 'closed') {
        return
      }
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {})
      }
      try {
        const source = ctx.createBufferSource()
        source.buffer = buffer
        source.playbackRate.value = rate
        source.connect(gain)
        source.onended = () => {
          activeSources.delete(source)
          try {
            source.disconnect()
          } catch {
            // Ignore already-disconnected node errors.
          }
        }
        activeSources.add(source)
        source.start(0)
      } catch {
        // Ignore playback errors in restricted browser environments.
      }
    })
  }

  function stopAll(): void {
    generation += 1
    if (typeof window === 'undefined') return

    for (const source of activeSources) {
      source.onended = null
      try {
        source.stop()
      } catch {
        // Ignore if source already ended or was never started.
      }
      try {
        source.disconnect()
      } catch {
        // Ignore already-disconnected node errors.
      }
    }
    activeSources.clear()

    for (const audio of activeFallbackAudios) {
      resetAudioElement(audio)
    }
    activeFallbackAudios.clear()
  }

  function dispose(): void {
    disposed = true
    stopAll()
    bufferCache.clear()
    if (audioCtx) {
      const ctx = audioCtx
      audioCtx = null
      masterGain = null
      if (ctx.state !== 'closed') {
        void ctx.close().catch(() => {})
      }
    }
  }

  return {
    play,
    preload,
    setVolume,
    stopAll,
    dispose,
  }
}
