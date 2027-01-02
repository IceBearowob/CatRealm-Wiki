<template>
  <div class="cr-cat-wrap">
    <!-- 搜尋與篩選工具列 -->
    <McCatalogToolbar
      v-model="searchQuery"
      placeholder="搜尋武器名稱、招式名稱、效果或英文 ID…"
      aria-label="搜尋魔法武器"
      search-box-class="cr-mw-search-box"
      :has-active-filter="hasActiveFilter"
      @reset="resetFilters"
    >
      <template #count>
        顯示 <strong>{{ filteredWeapons.length }}</strong> / {{ MAGIC_WEAPONS.length }} 把（<strong>{{ filteredSkillCount }}</strong> 招）
      </template>
      <template #filters>
        <div class="cr-cat-filter-row" role="group" aria-label="屬性篩選">
          <span class="cr-cat-filter-label">屬性</span>
          <button
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeGroup === 'all' }"
            :aria-pressed="activeGroup === 'all'"
            @click="activeGroup = 'all'"
          >
            全部
          </button>
          <button
            v-for="el in MAGIC_ELEMENTS"
            :key="el.key"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeGroup === el.key }"
            :aria-pressed="activeGroup === el.key"
            @click="activeGroup = el.key"
          >
            <img :src="withBase(el.icon)" :alt="el.name" class="cr-cat-pill-icon" />
            <span>{{ el.name }}</span>
          </button>
          <button
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeGroup === 'cross' }"
            :aria-pressed="activeGroup === 'cross'"
            @click="activeGroup = 'cross'"
          >
            跨屬性
          </button>
        </div>

        <div class="cr-cat-filter-row" role="group" aria-label="品階篩選">
          <span class="cr-cat-filter-label">品階</span>
          <button
            v-for="opt in RARITY_OPTIONS"
            :key="opt.value"
            type="button"
            class="cr-cat-pill"
            :class="{ 'is-active': activeRarity === opt.value }"
            :aria-pressed="activeRarity === opt.value"
            @click="activeRarity = opt.value"
          >
            {{ opt.label }}
          </button>
        </div>
      </template>
    </McCatalogToolbar>

    <!-- 空結果 -->
    <div v-if="filteredWeapons.length === 0" class="cr-cat-empty">
      <div class="cr-cat-empty-title">找不到符合條件的魔法武器</div>
      <div class="cr-cat-empty-desc">請試著放寬篩選條件或變更關鍵字。</div>
      <button type="button" class="cr-cat-reset-btn" @click="resetFilters">清除篩選</button>
    </div>

    <!-- 武器卡片清單 -->
    <div v-else class="cr-mw-grid">
      <article
        v-for="weapon in filteredWeapons"
        :key="weapon.key"
        class="cr-mw-card"
        :class="`is-rarity-${weapon.rarity}`"
      >
        <header class="cr-mw-card-head">
          <div class="cr-mw-icon-box">
            <img :src="withBase(weapon.icon)" :alt="weapon.name" class="cr-mw-icon" loading="lazy" decoding="async" />
          </div>
          <div class="cr-mw-head-main">
            <div class="cr-mw-title-row">
              <h4 class="cr-mw-name">{{ weapon.name }}</h4>
              <span class="cr-mw-rarity" :class="`is-rarity-${weapon.rarity}`">
                {{ MAGIC_RARITY_LABELS[weapon.rarity] }}
              </span>
            </div>
            <div class="cr-mw-meta-row">
              <code class="cr-mw-key">{{ weapon.key }}</code>
              <span class="cr-mw-elems">
                <span
                  v-for="elKey in weapon.elements"
                  :key="elKey"
                  class="cr-mw-elem-tag"
                >
                  <img
                    :src="withBase(MAGIC_ELEMENT_MAP[elKey].icon)"
                    :alt="MAGIC_ELEMENT_MAP[elKey].name"
                    class="cr-mw-elem-icon"
                    loading="lazy"
                    decoding="async"
                  />
                  {{ MAGIC_ELEMENT_MAP[elKey].name }}
                </span>
              </span>
            </div>
          </div>
        </header>

        <ul class="cr-mw-skills">
          <li v-for="skill in weapon.skills" :key="skill.key" class="cr-mw-skill">
            <div class="cr-mw-skill-head">
              <span class="cr-mw-stage" :class="`is-stage-${skill.stage}`">
                {{ MAGIC_STAGE_LABELS[skill.stage] }}
              </span>
              <span class="cr-mw-skill-name">{{ skill.name }}</span>
              <span class="cr-mw-skill-stats">
                <span
                  v-for="(cost, elKey) in skill.costs"
                  :key="elKey"
                  class="cr-mw-cost"
                >
                  <img
                    :src="withBase(MAGIC_ELEMENT_MAP[elKey as MagicElementKey].icon)"
                    :alt="MAGIC_ELEMENT_MAP[elKey as MagicElementKey].name"
                    class="cr-mw-cost-icon"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{{ cost }}</span>
                </span>
                <span class="cr-mw-cd">冷卻 {{ skill.cooldown }}s</span>
                <button
                  type="button"
                  class="cr-mw-preview-btn"
                  :aria-label="`預覽 ${skill.name} 施放動畫`"
                  @click="openPreview(weapon, skill)"
                >
                  <span class="cr-mw-play-tri" aria-hidden="true">▶</span>
                  <span>預覽</span>
                </button>
              </span>
            </div>
            <p class="cr-mw-skill-desc">{{ skill.description }}</p>
          </li>
        </ul>
      </article>
    </div>

    <!-- 技能動畫預覽燈箱（點擊才載入，零首屏流量） -->
    <Teleport v-if="activePreview" to="body">
      <div
        class="cr-mw-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="`${activePreview.weapon.name} — ${activePreview.skill.name} 施放預覽`"
        @click.self="closePreview"
      >
        <div class="cr-mw-modal">
          <header class="cr-mw-modal-head">
            <div class="cr-mw-modal-title-wrap">
              <img
                :src="withBase(activePreview.weapon.icon)"
                :alt="activePreview.weapon.name"
                class="cr-mw-modal-weapon-icon"
              />
              <div>
                <div class="cr-mw-modal-sub">
                  {{ activePreview.weapon.name }} · {{ MAGIC_STAGE_LABELS[activePreview.skill.stage] }}
                </div>
                <h3 class="cr-mw-modal-title">
                  {{ activePreview.skill.name }}
                  <code class="cr-mw-modal-key">{{ activePreview.skill.key }}</code>
                </h3>
              </div>
            </div>
            <button
              ref="closeBtnRef"
              type="button"
              class="cr-mw-modal-close"
              aria-label="關閉預覽"
              @click="closePreview"
            >
              ✕
            </button>
          </header>

          <div class="cr-mw-modal-video-wrap">
            <video
              ref="videoRef"
              :key="activePreview.skill.key"
              :src="withBase(`/media/magic/${activePreview.skill.key}.mp4`)"
              class="cr-mw-modal-video"
              autoplay
              loop
              muted
              playsinline
              preload="auto"
              @click="togglePlay"
              @loadedmetadata="onLoadedMetadata"
              @play="onPlay"
              @pause="onPause"
              @timeupdate="onTimeUpdate"
            />
          </div>

          <div class="cr-mw-player-bar" role="group" aria-label="影片播放控制">
            <button
              type="button"
              class="cr-mw-ctrl-btn"
              :aria-label="isPlaying ? '暫停' : '播放'"
              @click="togglePlay"
            >
              <span>{{ isPlaying ? '⏸' : '▶' }}</span>
              <span>{{ isPlaying ? '暫停' : '播放' }}</span>
            </button>

            <button
              type="button"
              class="cr-mw-ctrl-btn"
              aria-label="重播"
              @click="replayVideo"
            >
              <span>↺</span>
              <span>重播</span>
            </button>

            <button
              type="button"
              class="cr-mw-ctrl-btn"
              :class="{ 'is-active': isSlowMo }"
              :aria-pressed="isSlowMo"
              aria-label="切換慢動作倍速"
              @click="toggleSlowMo"
            >
              <span>{{ isSlowMo ? '0.35x 慢動作' : '1.0x 原速' }}</span>
            </button>

            <input
              type="range"
              class="cr-mw-scrubber"
              aria-label="播放進度條"
              min="0"
              :max="duration > 0 ? duration : 1"
              step="0.01"
              :value="currentTime"
              :disabled="duration <= 0"
              @pointerdown="onSeekStart"
              @pointerup="onSeekEnd"
              @pointercancel="onSeekEnd"
              @input="onSeekInput"
            />

            <span class="cr-mw-time">
              {{ formatSec(currentTime) }} / {{ formatSec(duration) }}
            </span>
          </div>

          <footer class="cr-mw-modal-foot">
            <div class="cr-mw-studio-hint">
              場地方向：左側為施放者，右側為標靶（地上一格 = 1 方塊）；點影片或按 <code>Space</code> 可暫停，<code>←</code>／<code>→</code> 切換招式
            </div>
            <p class="cr-mw-modal-desc">{{ activePreview.skill.description }}</p>
            <div class="cr-mw-modal-bottom">
              <div class="cr-mw-modal-stats">
                <span
                  v-for="(cost, elKey) in activePreview.skill.costs"
                  :key="elKey"
                  class="cr-mw-cost"
                >
                  <img
                    :src="withBase(MAGIC_ELEMENT_MAP[elKey as MagicElementKey].icon)"
                    :alt="MAGIC_ELEMENT_MAP[elKey as MagicElementKey].name"
                    class="cr-mw-cost-icon"
                  />
                  <span>{{ cost }}</span>
                </span>
                <span class="cr-mw-cd">冷卻 {{ activePreview.skill.cooldown }}s</span>
              </div>

              <div v-if="activePreview.weapon.skills.length > 1" class="cr-mw-modal-tabs" role="tablist" aria-label="切換武器招式">
                <button
                  v-for="sk in activePreview.weapon.skills"
                  :key="sk.key"
                  type="button"
                  role="tab"
                  :aria-selected="sk.key === activePreview.skill.key"
                  class="cr-mw-modal-tab"
                  :class="{ 'is-active': sk.key === activePreview.skill.key }"
                  @click="openPreview(activePreview.weapon, sk)"
                >
                  {{ MAGIC_STAGE_LABELS[sk.stage] }}・{{ sk.name }}
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  MAGIC_ELEMENTS,
  MAGIC_ELEMENT_MAP,
  MAGIC_RARITY_LABELS,
  MAGIC_STAGE_LABELS,
  MAGIC_WEAPONS,
  type MagicElementKey,
  type MagicWeaponEntry,
  type MagicWeaponGroup,
  type MagicWeaponRarity,
  type MagicWeaponSkill
} from '../data/magicSystemData'
import McCatalogToolbar from './McCatalogToolbar.vue'

type GroupFilter = 'all' | MagicWeaponGroup
type RarityFilter = 'all' | MagicWeaponRarity

const RARITY_OPTIONS: Array<{ value: RarityFilter; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'common', label: '一般（1 招）' },
  { value: 'rare', label: '稀有（2 招）' },
  { value: 'legendary', label: '傳說（3 招）' },
  { value: 'mythic', label: '神話（3 招）' }
]

const searchQuery = ref('')
const activeGroup = ref<GroupFilter>('all')
const activeRarity = ref<RarityFilter>('all')

const hasActiveFilter = computed(
  () =>
    searchQuery.value.trim() !== '' ||
    activeGroup.value !== 'all' ||
    activeRarity.value !== 'all'
)

const filteredWeapons = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return MAGIC_WEAPONS.filter((w) => {
    if (activeGroup.value !== 'all' && w.group !== activeGroup.value) return false
    if (activeRarity.value !== 'all' && w.rarity !== activeRarity.value) return false
    if (!q) return true
    if (
      w.name.toLowerCase().includes(q) ||
      w.enName.toLowerCase().includes(q) ||
      w.key.toLowerCase().includes(q)
    ) {
      return true
    }
    return w.skills.some(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.key.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    )
  })
})

const filteredSkillCount = computed(() =>
  filteredWeapons.value.reduce((sum, w) => sum + w.skills.length, 0)
)

function resetFilters() {
  searchQuery.value = ''
  activeGroup.value = 'all'
  activeRarity.value = 'all'
}

const activePreview = ref<{ weapon: MagicWeaponEntry; skill: MagicWeaponSkill } | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)
const isPlaying = ref(true)
const isSlowMo = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const isScrubbing = ref(false)

let rafId: number | null = null
let prevBodyOverflow: string | null = null
let previousFocusEl: HTMLElement | null = null

function lockBodyScroll() {
  if (typeof document === 'undefined' || prevBodyOverflow !== null) return
  prevBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
}

function unlockBodyScroll() {
  if (typeof document === 'undefined' || prevBodyOverflow === null) return
  document.body.style.overflow = prevBodyOverflow
  prevBodyOverflow = null
}

function detachScrubListeners() {
  if (typeof window === 'undefined') return
  window.removeEventListener('pointerup', onSeekEnd)
  window.removeEventListener('pointercancel', onSeekEnd)
}

function stopProgressLoop() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
}

function startProgressLoop() {
  stopProgressLoop()
  const step = () => {
    const el = videoRef.value
    if (!el || el.paused) {
      rafId = null
      return
    }
    if (!isScrubbing.value) {
      currentTime.value = el.currentTime
      if (el.duration && Number.isFinite(el.duration)) {
        duration.value = el.duration
      }
    }
    rafId = window.requestAnimationFrame(step)
  }
  rafId = window.requestAnimationFrame(step)
}

function applyPlaybackRate() {
  const el = videoRef.value
  if (el) {
    el.playbackRate = isSlowMo.value ? 0.35 : 1.0
  }
}

function onLoadedMetadata() {
  const el = videoRef.value
  if (!el) return
  duration.value = Number.isFinite(el.duration) ? el.duration : 0
  currentTime.value = el.currentTime || 0
  applyPlaybackRate()
}

function onPlay() {
  isPlaying.value = true
  applyPlaybackRate()
  startProgressLoop()
}

function onPause() {
  isPlaying.value = false
  stopProgressLoop()
}

function onTimeUpdate() {
  const el = videoRef.value
  if (!el || isScrubbing.value) return
  currentTime.value = el.currentTime
  if (el.duration && Number.isFinite(el.duration)) {
    duration.value = el.duration
  }
}

function togglePlay() {
  const el = videoRef.value
  if (!el) return
  if (el.paused) {
    applyPlaybackRate()
    el.play().catch(() => {})
  } else {
    el.pause()
  }
}

function replayVideo() {
  const el = videoRef.value
  if (!el) return
  el.currentTime = 0
  currentTime.value = 0
  applyPlaybackRate()
  el.play().catch(() => {})
}

function toggleSlowMo() {
  isSlowMo.value = !isSlowMo.value
  applyPlaybackRate()
}

function onSeekStart() {
  isScrubbing.value = true
  if (typeof window !== 'undefined') {
    window.addEventListener('pointerup', onSeekEnd)
    window.addEventListener('pointercancel', onSeekEnd)
  }
}

function onSeekEnd() {
  isScrubbing.value = false
  detachScrubListeners()
}

function onSeekInput(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  currentTime.value = val
  const el = videoRef.value
  if (el && Number.isFinite(val)) {
    el.currentTime = val
  }
}

function formatSec(sec: number) {
  const safe = Number.isFinite(sec) && sec > 0 ? sec : 0
  return `${safe.toFixed(1)}s`
}

function openPreview(weapon: MagicWeaponEntry, skill: MagicWeaponSkill) {
  const wasClosed = !activePreview.value
  if (wasClosed && typeof document !== 'undefined') {
    previousFocusEl = document.activeElement as HTMLElement | null
  }
  stopProgressLoop()
  onSeekEnd()
  currentTime.value = 0
  duration.value = 0
  isPlaying.value = true
  activePreview.value = { weapon, skill }
  lockBodyScroll()
  if (wasClosed) {
    void nextTick(() => {
      closeBtnRef.value?.focus()
    })
  }
}

function closePreview() {
  stopProgressLoop()
  onSeekEnd()
  activePreview.value = null
  unlockBodyScroll()
  previousFocusEl?.focus?.()
  previousFocusEl = null
}

function handleKeydown(e: KeyboardEvent) {
  if (!activePreview.value) return
  if (e.key === 'Escape') {
    closePreview()
    return
  }
  const target = e.target as HTMLElement | null
  const isRangeInput = target?.tagName === 'INPUT'
  const isButton = target?.tagName === 'BUTTON'

  if ((e.code === 'Space' || e.key === ' ') && !isButton && !isRangeInput) {
    e.preventDefault()
    togglePlay()
    return
  }

  const skills = activePreview.value.weapon.skills
  if (skills.length <= 1 || isRangeInput) return
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const idx = skills.findIndex((s) => s.key === activePreview.value?.skill.key)
    if (idx < 0) return
    const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + skills.length) % skills.length
    openPreview(activePreview.value.weapon, skills[nextIdx])
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  stopProgressLoop()
  detachScrubListeners()
  unlockBodyScroll()
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.cr-mw-search-box {
  flex: 1 1 260px;
  max-width: 420px;
}

.cr-mw-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(460px, 1fr));
  gap: 14px;
}

@media (max-width: 600px) {
  .cr-mw-grid {
    grid-template-columns: 1fr;
  }
}

.cr-mw-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  border-left-width: 4px;
}

.cr-mw-card.is-rarity-common {
  border-left-color: #94a3b8;
}

.cr-mw-card.is-rarity-rare {
  border-left-color: #38bdf8;
}

.cr-mw-card.is-rarity-legendary {
  border-left-color: #f59e0b;
}

.cr-mw-card.is-rarity-mythic {
  border-left-color: #c084fc;
}

.cr-mw-card-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cr-mw-icon-box {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-mw-icon {
  width: 40px;
  height: 40px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-mw-head-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cr-mw-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.vp-doc .cr-mw-name {
  margin: 0;
  font-size: 1.04rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.cr-mw-rarity {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 999px;
  line-height: 1.5;
}

.cr-mw-rarity.is-rarity-common {
  background: rgba(148, 163, 184, 0.18);
  color: #475569;
}

.dark .cr-mw-rarity.is-rarity-common {
  color: #cbd5e1;
}

.cr-mw-rarity.is-rarity-rare {
  background: rgba(56, 189, 248, 0.18);
  color: #0284c7;
}

.dark .cr-mw-rarity.is-rarity-rare {
  color: #7dd3fc;
}

.cr-mw-rarity.is-rarity-legendary {
  background: rgba(245, 158, 11, 0.18);
  color: #b45309;
}

.dark .cr-mw-rarity.is-rarity-legendary {
  color: #fcd34d;
}

.cr-mw-rarity.is-rarity-mythic {
  background: rgba(192, 132, 252, 0.2);
  color: #7e22ce;
}

.dark .cr-mw-rarity.is-rarity-mythic {
  color: #d8b4fe;
}

.cr-mw-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cr-mw-key {
  font-size: 0.74rem;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.cr-mw-elems {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cr-mw-elem-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
}

.cr-mw-elem-icon,
.cr-mw-cost-icon {
  width: 14px;
  height: 14px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.vp-doc .cr-mw-skills {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cr-mw-skill {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-mw-skill-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}

.cr-mw-stage {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  flex-shrink: 0;
}

.cr-mw-stage.is-stage-1 {
  background: rgba(16, 185, 129, 0.16);
  color: #047857;
}

.dark .cr-mw-stage.is-stage-1 {
  color: #6ee7b7;
}

.cr-mw-stage.is-stage-2 {
  background: rgba(59, 130, 246, 0.16);
  color: #1d4ed8;
}

.dark .cr-mw-stage.is-stage-2 {
  color: #93c5fd;
}

.cr-mw-stage.is-stage-3 {
  background: rgba(168, 85, 247, 0.16);
  color: #7e22ce;
}

.dark .cr-mw-stage.is-stage-3 {
  color: #d8b4fe;
}

.cr-mw-skill-name {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
}

.cr-mw-skill-stats {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.78rem;
}

.cr-mw-cost {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-mw-cd {
  color: var(--vp-c-text-2);
  padding: 0 5px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
}

.vp-doc .cr-mw-skill-desc {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.cr-mw-preview-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.74rem;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.cr-mw-preview-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.cr-mw-play-tri {
  font-size: 0.62rem;
  line-height: 1;
}

.cr-mw-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(8, 10, 14, 0.78);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.cr-mw-modal {
  width: min(820px, 100%);
  max-height: 92vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
}

.cr-mw-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-mw-modal-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.cr-mw-modal-weapon-icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-mw-modal-sub {
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
  line-height: 1.3;
}

.cr-mw-modal-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cr-mw-modal-key {
  font-size: 0.74rem;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.cr-mw-modal-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  flex-shrink: 0;
  font-size: 0.9rem;
}

.cr-mw-modal-close:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-mw-modal-video-wrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #1a1c22;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cr-mw-modal-video {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
  background: #1a1c22;
  cursor: pointer;
}

.cr-mw-player-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 14px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-mw-ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.cr-mw-ctrl-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-mw-ctrl-btn.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.cr-mw-scrubber {
  flex: 1 1 140px;
  min-width: 100px;
  height: 6px;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.cr-mw-time {
  font-size: 0.76rem;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  min-width: 78px;
  text-align: right;
}

.cr-mw-studio-hint {
  font-size: 0.76rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.cr-mw-studio-hint code {
  font-size: 0.72rem;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.cr-mw-modal-foot {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-mw-modal-desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.cr-mw-modal-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.cr-mw-modal-stats {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
}

.cr-mw-modal-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cr-mw-modal-tab {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.cr-mw-modal-tab:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.cr-mw-modal-tab.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
</style>
