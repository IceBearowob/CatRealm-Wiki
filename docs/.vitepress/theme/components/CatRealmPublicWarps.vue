<template>
  <div class="cr-pw-wrapper">
    <!-- 頂部狀態與控制列 -->
    <div class="cr-pw-toolbar">
      <div class="cr-pw-status-row">
        <div class="cr-pw-badge" :class="{ 'is-empty': hasLoadedOnce && warps.length === 0 }">
          <span class="cr-pw-dot" aria-hidden="true"></span>
          <span v-if="!hasLoadedOnce && isLoading">載入活躍公傳點中…</span>
          <span v-else-if="trimmedQuery">
            符合 <strong>{{ filteredWarps.length }}</strong> / {{ warps.length }} 個
          </span>
          <span v-else>
            目前活躍 <strong>{{ warps.length }}</strong> 個公傳點
          </span>
        </div>

        <div class="cr-pw-updated" aria-live="polite">
          上次更新：<span>{{ formattedUpdatedAt }}</span>
        </div>
      </div>

      <div class="cr-pw-controls-row">
        <div class="cr-pw-search-box">
          <input
            v-model="searchQuery"
            type="text"
            class="cr-pw-search-input"
            placeholder="搜尋玩家名稱…"
            aria-label="搜尋玩家名稱"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="cr-pw-search-clear"
            aria-label="清除搜尋"
            @click="clearSearch"
          >
            ✕
          </button>
        </div>
      </div>
    </div>

    <!-- 已有資料但背景更新失敗：柔和警示橫幅 -->
    <div
      v-if="errorMessage && hasLoadedOnce"
      class="cr-pw-banner is-warning"
      role="alert"
    >
      <div class="cr-pw-banner-text">
        {{ errorMessage }}，目前顯示上次取得的資料。
      </div>
    </div>

    <!-- 初次載入 Skeleton -->
    <div
      v-if="isLoading && !hasLoadedOnce"
      class="cr-pw-grid"
      aria-busy="true"
      aria-label="載入公傳點列表中"
    >
      <div v-for="n in 6" :key="n" class="cr-pw-card is-skeleton">
        <div class="cr-pw-card-top">
          <div class="cr-pw-skel-avatar"></div>
          <div class="cr-pw-skel-lines">
            <div class="cr-pw-skel-line is-name"></div>
            <div class="cr-pw-skel-line is-sub"></div>
          </div>
        </div>
        <div class="cr-pw-skel-cmd"></div>
      </div>
    </div>

    <!-- 首次載入即失敗 -->
    <div
      v-else-if="errorMessage && !hasLoadedOnce"
      class="cr-pw-state-card is-error"
      role="alert"
    >
      <div class="cr-pw-state-title">無法取得公傳點列表</div>
      <div class="cr-pw-state-desc">{{ errorMessage }}</div>
      <button
        type="button"
        class="cr-pw-btn cr-pw-primary-btn"
        :disabled="isBusy || isRateLimited"
        @click="retryInitialLoad"
      >
        {{
          isBusy
            ? '載入中…'
            : isRateLimited
              ? `請稍候（${formatDuration(rateLimitRemainingSeconds)}）`
              : '重新載入'
        }}
      </button>
    </div>

    <!-- 空狀態：目前無活躍公傳點 -->
    <div v-else-if="warps.length === 0" class="cr-pw-state-card">
      <div class="cr-pw-state-title">目前沒有活躍的公傳點</div>
      <div class="cr-pw-state-desc">
        當持有月卡的玩家設定公共傳送點後，將會即時顯示於此列表。
      </div>
    </div>

    <!-- 空狀態：搜尋無符合項目 -->
    <div v-else-if="filteredWarps.length === 0" class="cr-pw-state-card">
      <div class="cr-pw-state-title">找不到符合「{{ trimmedQuery }}」的公傳點</div>
      <div class="cr-pw-state-desc">請嘗試其他玩家名稱關鍵字，或清除搜尋條件。</div>
      <button type="button" class="cr-pw-btn" @click="clearSearch">
        清除搜尋
      </button>
    </div>

    <!-- 活躍公傳點卡片網格 -->
    <div v-else class="cr-pw-grid">
      <article
        v-for="entry in filteredWarps"
        :key="entry.key"
        class="cr-pw-card"
      >
        <div class="cr-pw-card-top">
          <img
            :src="getAvatarSrc(entry)"
            :alt="`${entry.name} 頭像`"
            width="36"
            height="36"
            loading="lazy"
            class="cr-pw-avatar"
            @error="markAvatarFailed(entry.key)"
          />
          <div class="cr-pw-player-meta">
            <div class="cr-pw-player-name" :title="entry.name">
              {{ entry.name }}
            </div>
            <div class="cr-pw-player-tag">活躍公傳點</div>
          </div>
        </div>

        <div class="cr-pw-cmd-row">
          <code class="cr-pw-cmd" :title="entry.command">{{ entry.command }}</code>
          <button
            type="button"
            class="cr-pw-copy-btn"
            :class="{ 'is-copied': copiedKey === entry.key }"
            :aria-label="`複製指令 ${entry.command}`"
            @click="copyCommand(entry)"
          >
            {{ copiedKey === entry.key ? '已複製 ✓' : '複製' }}
          </button>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, shallowRef } from 'vue'
import { withBase } from 'vitepress'

interface PublicWarpItem {
  uuid: string
  name: string
}

interface PublicWarpEntry extends PublicWarpItem {
  key: string
  command: string
}

const API_URL = 'https://api.catrealm.net/publics'
const FACE_API_BASE = 'https://api.catrealm.net/discord/face/'
const REFRESH_INTERVAL_SECONDS = 300
const MIN_RETRY_AFTER_SECONDS = 1
const MAX_RETRY_AFTER_SECONDS = 3600
const REQUEST_TIMEOUT_MS = 10000
const FALLBACK_AVATAR = '/textures/emoji/mob/steve.png'

const warps = shallowRef<PublicWarpEntry[]>([])
const searchQuery = ref('')
const rateLimitUntilMs = ref<number>(0)
const rateLimitRemainingSeconds = ref<number>(0)
const isLoading = ref(false)
const isRefreshing = ref(false)
const hasLoadedOnce = ref(false)
const errorMessage = ref('')
const lastUpdatedAt = ref<Date | null>(null)
const copiedKey = ref<string | null>(null)
const failedAvatars = reactive<Record<string, boolean>>({})

let activeController: AbortController | null = null
let refreshTimer: number | null = null
let rateLimitTimer: number | null = null
let copyResetTimer: number | null = null

const isBusy = computed(() => isLoading.value || isRefreshing.value)
const isRateLimited = computed(() => rateLimitRemainingSeconds.value > 0)
const trimmedQuery = computed(() => searchQuery.value.trim())

const filteredWarps = computed<PublicWarpEntry[]>(() => {
  const keyword = trimmedQuery.value.toLowerCase()
  if (!keyword) return warps.value
  return warps.value.filter((entry) => entry.name.toLowerCase().includes(keyword))
})

const formattedUpdatedAt = computed(() => {
  if (!lastUpdatedAt.value) return '—'
  return lastUpdatedAt.value.toLocaleTimeString('zh-TW', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
})

function formatDuration(totalSeconds: number): string {
  const sec = Math.max(0, Math.ceil(totalSeconds))
  if (sec >= 60) {
    const minutes = Math.floor(sec / 60)
    const remainder = sec % 60
    return `${minutes} 分 ${String(remainder).padStart(2, '0')} 秒`
  }
  return `${sec} 秒`
}

function clampRetryAfter(seconds: number): number {
  return Math.min(MAX_RETRY_AFTER_SECONDS, Math.max(MIN_RETRY_AFTER_SECONDS, Math.ceil(seconds)))
}

function parseRetryAfterSeconds(headerValue: string | null): number | null {
  if (!headerValue) return null
  const trimmed = headerValue.trim()
  if (!trimmed) return null

  if (/^\d+$/.test(trimmed)) {
    const parsed = Number.parseInt(trimmed, 10)
    return Number.isFinite(parsed) ? clampRetryAfter(parsed) : null
  }

  const parsedDateMs = Date.parse(trimmed)
  if (!Number.isNaN(parsedDateMs)) {
    const diffSeconds = (parsedDateMs - Date.now()) / 1000
    return clampRetryAfter(diffSeconds)
  }

  return null
}

function syncRateLimitRemaining(): number {
  if (rateLimitUntilMs.value <= 0) {
    rateLimitRemainingSeconds.value = 0
    return 0
  }
  const remaining = Math.max(0, Math.ceil((rateLimitUntilMs.value - Date.now()) / 1000))
  rateLimitRemainingSeconds.value = remaining
  if (remaining <= 0) {
    rateLimitUntilMs.value = 0
  }
  return remaining
}

function normalizeWarps(rawList: unknown): PublicWarpEntry[] {
  if (!Array.isArray(rawList)) {
    throw new Error('API 回傳格式不正確')
  }

  const seenKeys = new Set<string>()
  const result: PublicWarpEntry[] = []

  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue
    const record = item as Record<string, unknown>
    const rawName = typeof record.name === 'string' ? record.name.trim() : ''
    if (!rawName) continue

    const rawUuid = typeof record.uuid === 'string' ? record.uuid.trim() : ''
    const key = rawUuid || rawName
    if (seenKeys.has(key)) continue
    seenKeys.add(key)

    result.push({
      uuid: rawUuid,
      name: rawName,
      key,
      command: `/to by ${rawName}`
    })
  }

  return result
}

function clearRefreshTimer() {
  if (refreshTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(refreshTimer)
  }
  refreshTimer = null
}

function clearRateLimitTimer() {
  if (rateLimitTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(rateLimitTimer)
  }
  rateLimitTimer = null
}

function scheduleNextRefresh(delaySeconds: number) {
  if (typeof window === 'undefined') return
  clearRefreshTimer()
  const ms = Math.max(1, Math.ceil(delaySeconds)) * 1000
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null
    if (typeof document !== 'undefined' && document.hidden) return
    if (isBusy.value) return
    void fetchPublicWarps({ silent: hasLoadedOnce.value })
  }, ms)
}

function startRateLimitCountdown() {
  if (typeof window === 'undefined') return
  clearRateLimitTimer()
  rateLimitTimer = window.setInterval(() => {
    const remaining = syncRateLimitRemaining()
    if (remaining <= 0) {
      clearRateLimitTimer()
      if (typeof document !== 'undefined' && !document.hidden && !isBusy.value) {
        void fetchPublicWarps({ silent: hasLoadedOnce.value })
      }
    }
  }, 1000)
}

async function fetchPublicWarps(options?: { silent?: boolean }) {
  if (typeof window === 'undefined') return

  const activeCooldown = syncRateLimitRemaining()
  if (activeCooldown > 0) {
    startRateLimitCountdown()
    return
  }

  clearRefreshTimer()

  if (activeController) {
    activeController.abort()
    activeController = null
  }

  const controller = new AbortController()
  activeController = controller

  let didTimeout = false
  const timeoutId = window.setTimeout(() => {
    didTimeout = true
    controller.abort()
  }, REQUEST_TIMEOUT_MS)

  if (options?.silent || hasLoadedOnce.value) {
    isRefreshing.value = true
  } else {
    isLoading.value = true
  }

  try {
    const response = await fetch(API_URL, {
      cache: 'no-store',
      signal: controller.signal
    })

    if (response.status === 429) {
      const parsedRetryAfter = parseRetryAfterSeconds(response.headers.get('Retry-After'))
      const waitSeconds = parsedRetryAfter ?? REFRESH_INTERVAL_SECONDS
      rateLimitUntilMs.value = Date.now() + waitSeconds * 1000
      rateLimitRemainingSeconds.value = waitSeconds
      errorMessage.value =
        parsedRetryAfter !== null
          ? `請求過於頻繁（HTTP 429），已依伺服器指示延後 ${formatDuration(waitSeconds)} 後重試`
          : `請求過於頻繁（HTTP 429），已暫緩更新，將於 ${formatDuration(waitSeconds)} 後重試`
      startRateLimitCountdown()
      return
    }

    if (!response.ok) {
      throw new Error(`伺服器回應狀態異常（HTTP ${response.status}）`)
    }

    const data = (await response.json()) as { publics?: unknown }
    if (!data || !Array.isArray(data.publics)) {
      throw new Error('API 回傳格式不正確')
    }

    warps.value = normalizeWarps(data.publics)
    for (const key of Object.keys(failedAvatars)) {
      delete failedAvatars[key]
    }
    lastUpdatedAt.value = new Date()
    hasLoadedOnce.value = true
    rateLimitUntilMs.value = 0
    rateLimitRemainingSeconds.value = 0
    clearRateLimitTimer()
    errorMessage.value = ''
    scheduleNextRefresh(REFRESH_INTERVAL_SECONDS)
  } catch (err) {
    if ((err as { name?: string })?.name === 'AbortError' && !didTimeout) {
      return
    }
    if (didTimeout) {
      errorMessage.value = '連線逾時，無法取得最新公傳點資料'
    } else if (err instanceof Error && err.message.startsWith('伺服器回應狀態異常')) {
      errorMessage.value = err.message
    } else if (err instanceof Error && err.message === 'API 回傳格式不正確') {
      errorMessage.value = err.message
    } else {
      errorMessage.value = '無法連線至公傳點 API，請稍後再試'
    }
    scheduleNextRefresh(REFRESH_INTERVAL_SECONDS)
  } finally {
    window.clearTimeout(timeoutId)
    if (activeController === controller) {
      activeController = null
      isLoading.value = false
      isRefreshing.value = false
    }
  }
}

function retryInitialLoad() {
  if (syncRateLimitRemaining() > 0) return
  void fetchPublicWarps()
}

function clearSearch() {
  searchQuery.value = ''
}

function getAvatarSrc(entry: PublicWarpEntry): string {
  if (failedAvatars[entry.key]) {
    return withBase(FALLBACK_AVATAR)
  }
  return `${FACE_API_BASE}${encodeURIComponent(entry.name)}`
}

function markAvatarFailed(key: string) {
  failedAvatars[key] = true
}

function fallbackCopyText(text: string): boolean {
  if (typeof document === 'undefined') return false
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(textarea)
  return ok
}

async function copyCommand(entry: PublicWarpEntry) {
  if (typeof window === 'undefined') return

  let copied = false
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(entry.command)
      copied = true
    } catch {
      copied = fallbackCopyText(entry.command)
    }
  } else {
    copied = fallbackCopyText(entry.command)
  }

  if (!copied) return

  copiedKey.value = entry.key
  if (copyResetTimer !== null) {
    window.clearTimeout(copyResetTimer)
  }
  copyResetTimer = window.setTimeout(() => {
    copiedKey.value = null
    copyResetTimer = null
  }, 1800)
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  if (document.visibilityState !== 'visible' || isBusy.value) {
    return
  }

  const remaining = syncRateLimitRemaining()
  if (remaining > 0) {
    startRateLimitCountdown()
    return
  }

  const elapsedMs = lastUpdatedAt.value ? Date.now() - lastUpdatedAt.value.getTime() : Infinity
  if (!hasLoadedOnce.value || elapsedMs >= REFRESH_INTERVAL_SECONDS * 1000) {
    void fetchPublicWarps({ silent: hasLoadedOnce.value })
  } else if (refreshTimer === null) {
    const leftSec = Math.max(1, Math.ceil((REFRESH_INTERVAL_SECONDS * 1000 - elapsedMs) / 1000))
    scheduleNextRefresh(leftSec)
  }
}

onMounted(() => {
  void fetchPublicWarps()
  document.addEventListener('visibilitychange', handleVisibilityChange)
})

onBeforeUnmount(() => {
  clearRefreshTimer()
  clearRateLimitTimer()
  if (copyResetTimer !== null) {
    window.clearTimeout(copyResetTimer)
    copyResetTimer = null
  }
  if (activeController) {
    activeController.abort()
    activeController = null
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
})
</script>

<style scoped>
.cr-pw-wrapper {
  margin: 16px 0 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cr-pw-toolbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-pw-status-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.cr-pw-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(24, 160, 88, 0.35);
  background: rgba(24, 160, 88, 0.1);
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.4;
}

.cr-pw-badge.is-empty {
  border-color: var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.cr-pw-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #18a058;
  box-shadow: 0 0 0 0 rgba(24, 160, 88, 0.55);
  animation: cr-pw-pulse 2s infinite;
  flex-shrink: 0;
}

.cr-pw-badge.is-empty .cr-pw-dot {
  background: var(--vp-c-text-3);
  animation: none;
}

@keyframes cr-pw-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(24, 160, 88, 0.55);
  }
  70% {
    box-shadow: 0 0 0 6px rgba(24, 160, 88, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(24, 160, 88, 0);
  }
}

.cr-pw-updated {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.cr-pw-controls-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 10px;
}

.cr-pw-search-box {
  position: relative;
  flex: 1 1 200px;
  min-width: 0;
}

.cr-pw-search-input {
  width: 100%;
  padding: 6px 30px 6px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.4;
  box-sizing: border-box;
  transition: border-color 0.15s ease;
}

.cr-pw-search-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

.cr-pw-search-clear {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--vp-c-text-3);
  font-size: 12px;
  cursor: pointer;
}

.cr-pw-search-clear:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
}

.cr-pw-btn {
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.cr-pw-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-pw-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.cr-pw-primary-btn {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
}

.cr-pw-primary-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2, var(--vp-c-brand-1));
  border-color: var(--vp-c-brand-2, var(--vp-c-brand-1));
  color: #ffffff;
}

.cr-pw-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-warning-1, #e5a93c);
  background: var(--vp-c-warning-soft, rgba(229, 169, 60, 0.12));
  color: var(--vp-c-text-1);
  font-size: 13px;
}

.cr-pw-banner-text {
  flex: 1 1 220px;
}

.cr-pw-state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
  padding: 28px 18px;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-pw-state-card.is-error {
  border-style: solid;
  border-color: var(--vp-c-danger-1, #e05a47);
  background: var(--vp-c-danger-soft, rgba(224, 90, 71, 0.1));
}

.cr-pw-state-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-pw-state-desc {
  font-size: 13px;
  color: var(--vp-c-text-2);
  max-width: 440px;
}

.cr-pw-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 10px;
}

.cr-pw-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.cr-pw-card:not(.is-skeleton):hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.cr-pw-card-top {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.cr-pw-avatar {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  flex-shrink: 0;
  object-fit: cover;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.cr-pw-player-meta {
  min-width: 0;
  flex: 1;
}

.cr-pw-player-name {
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  user-select: text;
}

.cr-pw-player-tag {
  margin-top: 2px;
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--vp-c-text-2);
}

.cr-pw-cmd-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 6px 5px 9px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cr-pw-cmd {
  flex: 1;
  min-width: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-2);
  background: transparent;
  padding: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  user-select: all;
}

.cr-pw-copy-btn {
  flex-shrink: 0;
  padding: 3px 9px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.cr-pw-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cr-pw-copy-btn.is-copied {
  border-color: rgba(24, 160, 88, 0.55);
  background: rgba(24, 160, 88, 0.14);
  color: var(--vp-c-green-1, #18a058);
  font-weight: 600;
}

/* Skeleton 動畫 */
.cr-pw-skel-avatar,
.cr-pw-skel-line,
.cr-pw-skel-cmd {
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--vp-c-bg) 25%,
    var(--vp-c-divider) 50%,
    var(--vp-c-bg) 75%
  );
  background-size: 200% 100%;
  animation: cr-pw-shimmer 1.4s infinite;
}

.cr-pw-skel-avatar {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}

.cr-pw-skel-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cr-pw-skel-line {
  height: 12px;
}

.cr-pw-skel-line.is-name {
  width: 65%;
}

.cr-pw-skel-line.is-sub {
  width: 40%;
  height: 10px;
}

.cr-pw-skel-cmd {
  height: 30px;
  width: 100%;
}

@keyframes cr-pw-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 560px) {
  .cr-pw-grid {
    grid-template-columns: 1fr;
  }
}
</style>
