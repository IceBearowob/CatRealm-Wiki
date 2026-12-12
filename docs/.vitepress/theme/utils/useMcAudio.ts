import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createMcAudioPlayer, type McAudioPlayer } from './mcAudio'

const AUDIO_STORAGE_KEY = 'catrealm-sim-audio'
const LEGACY_STORAGE_KEYS = [
  'catrealm-raffle-sim-audio',
  'catrealm-land-draw-sim-audio',
  'catrealm-bt-sim-audio'
] as const

const sharedVolume = ref(70)
const sharedMuted = ref(false)
let hydratedFromStorage = false

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function hydrateAudioSettings(): void {
  if (hydratedFromStorage || typeof window === 'undefined') return
  hydratedFromStorage = true

  try {
    let raw = window.localStorage.getItem(AUDIO_STORAGE_KEY)
    let migratedFromLegacy = false

    if (!raw) {
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        const legacyRaw = window.localStorage.getItem(legacyKey)
        if (legacyRaw) {
          raw = legacyRaw
          migratedFromLegacy = true
          break
        }
      }
    }

    if (!raw) return
    const parsed = JSON.parse(raw) as { volume?: unknown; muted?: unknown }
    if (typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)) {
      sharedVolume.value = clampPercent(parsed.volume)
    }
    if (typeof parsed.muted === 'boolean') {
      sharedMuted.value = parsed.muted
    }

    if (migratedFromLegacy) {
      persistAudioSettings()
    }
  } catch {
    // Ignore storage read errors.
  }
}

function persistAudioSettings(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      AUDIO_STORAGE_KEY,
      JSON.stringify({ volume: sharedVolume.value, muted: sharedMuted.value })
    )
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

export function useMcAudio<K extends string>(
  soundPaths: Readonly<Record<K, string>>,
  resolvePath: (path: string) => string
) {
  const player: McAudioPlayer<K> = createMcAudioPlayer(soundPaths, resolvePath)

  const effectiveVolume = computed(() => (sharedMuted.value ? 0 : sharedVolume.value))
  const volumeIcon = computed(() => {
    if (sharedMuted.value || sharedVolume.value === 0) return '🔇'
    if (sharedVolume.value < 50) return '🔉'
    return '🔊'
  })

  function toggleMute(): void {
    if (sharedMuted.value) {
      sharedMuted.value = false
      if (sharedVolume.value === 0) {
        sharedVolume.value = 70
      }
    } else {
      sharedMuted.value = true
    }
    persistAudioSettings()
  }

  function onVolumeInput(event: Event): void {
    const next = Number((event.target as HTMLInputElement).value)
    if (!Number.isFinite(next)) return
    const clamped = clampPercent(next)
    if (clamped === 0) {
      sharedMuted.value = true
      persistAudioSettings()
      return
    }
    sharedVolume.value = clamped
    if (sharedMuted.value) {
      sharedMuted.value = false
    }
    persistAudioSettings()
  }

  watch(
    effectiveVolume,
    (nextVol) => {
      player.setVolume(nextVol / 100)
    },
    { immediate: true }
  )

  onMounted(() => {
    hydrateAudioSettings()
    player.setVolume(effectiveVolume.value / 100)
  })

  onBeforeUnmount(() => {
    player.dispose()
  })

  return {
    player,
    volume: sharedVolume,
    isMuted: sharedMuted,
    effectiveVolume,
    volumeIcon,
    toggleMute,
    onVolumeInput
  }
}
