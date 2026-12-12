<template>
  <div class="mc-gui-wrapper">
    <div class="mc-raffle-sim-container">
      <!-- 畫布：176x72 官方抽獎介面，3 倍像素比 (528x216) -->
      <div
        role="region"
        :aria-label="props.pool === 'diamond' ? '鑽石抽獎模擬器介面' : '貓幣抽獎模擬器介面'"
        class="mc-raffle-sim-canvas"
        :style="{
          '--mc-gui-bg': `url(${withBase(
            props.pool === 'diamond' ? '/textures/gui/raffle_diamond.png' : '/textures/gui/raffle.png'
          )})`
        }"
      >
        <!-- 上方 9 格轉輪槽位 -->
        <div
          v-for="slot in reelSlots"
          :key="`reel-${slot.col}`"
          :role="slot.item && !isDrawing ? 'button' : undefined"
          :tabindex="slot.item && !isDrawing ? 0 : undefined"
          :aria-label="slot.item ? slot.item.rawName : '待抽獎格'"
          class="mc-pos-item mc-draw-slot"
          :class="{
            'has-item': Boolean(slot.item),
            'is-center': slot.col === 4,
            'is-spinning': isDrawing,
            'is-claiming': slot.col === 4 && isDrawing && multiClaimIndex !== null,
            selected: !isDrawing && isMobileView && selectedSlotKey === slot.key
          }"
          :style="{
            left: ((7 + slot.col * 18) / 176) * 100 + '%',
            top: (23 / 72) * 100 + '%',
            width: (18 / 176) * 100 + '%',
            height: (18 / 72) * 100 + '%'
          }"
          @mouseenter="onReelSlotHover($event, slot)"
          @mouseleave="hideTooltip"
          @focus="onReelSlotHover($event, slot)"
          @blur="hideTooltip"
          @click="onReelSlotClick(slot)"
          @keydown.enter.prevent="onReelSlotClick(slot)"
          @keydown.space.prevent="onReelSlotClick(slot)"
        >
          <div v-if="slot.item && !isDrawing" class="mc-slot-highlight"></div>
          <img
            v-if="slot.item"
            :src="withBase(slot.item.icon)"
            :alt="slot.item.rawName"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 下方左側：自動循環切換 -->
        <div
          role="button"
          tabindex="0"
          :aria-pressed="autoLoop"
          :aria-label="autoLoop ? '自動循環（開啟）' : '自動循環（關閉）'"
          class="mc-pos-item mc-draw-btn"
          :class="{ selected: isMobileView && selectedSlotKey === 'auto-loop' }"
          :style="{
            left: (7 / 176) * 100 + '%',
            top: (41 / 72) * 100 + '%',
            width: (18 / 176) * 100 + '%',
            height: (18 / 72) * 100 + '%'
          }"
          @mouseenter="onAutoLoopHover($event)"
          @mouseleave="hideTooltip"
          @focus="onAutoLoopHover($event)"
          @blur="hideTooltip"
          @click="onAutoLoopClick($event)"
          @keydown.enter.prevent="onAutoLoopClick($event)"
          @keydown.space.prevent="onAutoLoopClick($event)"
        >
          <div class="mc-slot-highlight"></div>
          <img
            :src="
              withBase(
                autoLoop
                  ? '/textures/item/menu/raffle/auto_loop_on.png'
                  : '/textures/item/menu/raffle/auto_loop_off.png'
              )
            "
            :alt="autoLoop ? '自動循環（開啟）' : '自動循環（關閉）'"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 鑽石抽獎專用：抽獎模式切換 -->
        <div
          v-if="props.pool === 'diamond'"
          role="button"
          :tabindex="isDrawing ? -1 : 0"
          :aria-disabled="isDrawing ? 'true' : undefined"
          aria-label="抽獎模式"
          class="mc-pos-item mc-draw-btn"
          :class="{
            'is-disabled': isDrawing,
            selected: !isDrawing && isMobileView && selectedSlotKey === 'diamond-mode'
          }"
          :style="{
            left: (25 / 176) * 100 + '%',
            top: (41 / 72) * 100 + '%',
            width: (18 / 176) * 100 + '%',
            height: (18 / 72) * 100 + '%'
          }"
          @mouseenter="onDiamondModeHover($event)"
          @mouseleave="hideTooltip"
          @focus="onDiamondModeHover($event)"
          @blur="hideTooltip"
          @click="onDiamondModeClick($event)"
          @keydown.enter.prevent="onDiamondModeClick($event)"
          @keydown.space.prevent="onDiamondModeClick($event)"
        >
          <div v-if="!isDrawing" class="mc-slot-highlight"></div>
          <img
            :src="withBase('/textures/item/menu/raffle/diamond_mode.png')"
            alt="抽獎模式"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 下方中央：開始抽獎按鈕 -->
        <div
          role="button"
          :tabindex="isDrawing ? -1 : 0"
          :aria-disabled="isDrawing ? 'true' : undefined"
          :aria-label="isDrawing ? '抽獎進行中' : primaryDrawLabel"
          class="mc-pos-item mc-draw-btn"
          :class="{
            'is-disabled': isDrawing,
            selected: !isDrawing && isMobileView && selectedSlotKey === 'ticket'
          }"
          :style="{
            left: (79 / 176) * 100 + '%',
            top: (41 / 72) * 100 + '%',
            width: (18 / 176) * 100 + '%',
            height: (18 / 72) * 100 + '%'
          }"
          @mouseenter="onTicketHover($event)"
          @mouseleave="hideTooltip"
          @focus="onTicketHover($event)"
          @blur="hideTooltip"
          @click="onTicketClick"
          @keydown.enter.prevent="onTicketClick"
          @keydown.space.prevent="onTicketClick"
        >
          <div v-if="!isDrawing" class="mc-slot-highlight"></div>
          <img
            :src="withBase(isDrawing ? '/textures/item/menu/ticket_off.png' : '/textures/item/menu/ticket_on.png')"
            :alt="isDrawing ? '抽獎進行中' : primaryDrawLabel"
            class="mc-pixel-icon"
          />
        </div>

        <!-- 下方右側：獎品清單按鈕 -->
        <div
          role="button"
          tabindex="0"
          :aria-expanded="showPrizesPanel"
          aria-label="展開或收合獎品清單"
          class="mc-pos-item mc-draw-btn"
          :class="{ selected: isMobileView && selectedSlotKey === 'prizes' }"
          :style="{
            left: (151 / 176) * 100 + '%',
            top: (41 / 72) * 100 + '%',
            width: (18 / 176) * 100 + '%',
            height: (18 / 72) * 100 + '%'
          }"
          @mouseenter="onPrizesHover($event)"
          @mouseleave="hideTooltip"
          @focus="onPrizesHover($event)"
          @blur="hideTooltip"
          @click="onPrizesClick"
          @keydown.enter.prevent="onPrizesClick"
          @keydown.space.prevent="onPrizesClick"
        >
          <div class="mc-slot-highlight"></div>
          <img
            :src="withBase('/textures/item/menu/list_on.png')"
            alt="獎品清單"
            class="mc-pixel-icon"
          />
        </div>
      </div>

      <!-- 狀態 / 抽獎結果橫幅 -->
      <div
        v-if="isDrawing"
        class="mc-sim-outcome is-drawing"
        role="status"
        aria-live="polite"
      >
        <template v-if="claimingProgressOutcomes.length > 0 && activePlan">
          <div class="mc-sim-outcome-title">
            鑽石方塊 9 連抽領取中（{{ claimingProgressOutcomes.length }} / {{ activePlan.outcomes.length }}）…
          </div>
          <div class="mc-sim-outcome-desc">
            正在依序將抽中的 9 項獎品拿下來，可隨時點擊「跳過」立即全部揭曉。
          </div>
          <div class="mc-raffle-multi-grid">
            <div
              v-for="(entry, idx) in claimingProgressOutcomes"
              :key="`claiming-${idx}-${entry.item.id}`"
              class="mc-raffle-multi-cell"
              :class="`tier-${entry.tier}`"
            >
              <img
                :src="withBase(entry.item.icon)"
                :alt="entry.item.rawName"
                class="mc-raffle-multi-icon"
              />
              <span class="mc-raffle-multi-name">{{ entry.item.rawName }}</span>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="mc-sim-outcome-title">{{ drawingStatusTitle }}</div>
          <div class="mc-sim-outcome-desc">
            {{
              autoLoop
                ? '自動循環開啟中，可隨時點擊「跳過」揭曉本次結果，或關閉自動循環。'
                : '正在隨機轉動獎池（本次耗時隨機），可隨時點擊「跳過」直接查看結果。'
            }}
          </div>
        </template>
      </div>

      <div
        v-else-if="lastResult"
        :key="lastResult.id"
        class="mc-sim-outcome is-result"
        :class="`tier-${lastResult.headline.tier}`"
        role="status"
        aria-live="polite"
      >
        <template v-if="lastResult.kind === 'single'">
          <div class="mc-draw-result-row">
            <img
              :src="withBase(lastResult.headline.item.icon)"
              :alt="lastResult.headline.item.rawName"
              class="mc-draw-result-icon"
            />
            <div class="mc-draw-result-body">
              <div class="mc-sim-outcome-title mc-draw-result-title">
                <span>抽中：{{ lastResult.headline.item.rawName }}</span>
                <span class="mc-raffle-tier-badge" :class="`tier-${lastResult.headline.tier}`">
                  {{ TIER_LABELS[lastResult.headline.tier] }}
                </span>
                <span v-if="getItemSubtitle(lastResult.headline.item)" class="mc-raffle-sub-tag">
                  {{ getItemSubtitle(lastResult.headline.item) }}
                </span>
              </div>
              <div class="mc-sim-outcome-desc">
                出現機率 {{ lastResult.headline.item.rate }}
                <template v-if="props.pool === 'coin'">
                  ｜距離下次保底券：還差 {{ remainingForPity }} 抽
                </template>
              </div>
              <div v-if="lastResult.pityEarned > 0" class="mc-raffle-pity-banner">
                累積滿 {{ COIN_PITY_THRESHOLD }} 抽，獲得 {{ lastResult.pityEarned }} 張保底券！
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="lastResult.kind === 'multi9'">
          <div class="mc-draw-result-row">
            <img
              :src="withBase(lastResult.headline.item.icon)"
              :alt="lastResult.headline.item.rawName"
              class="mc-draw-result-icon"
            />
            <div class="mc-draw-result-body">
              <div class="mc-sim-outcome-title mc-draw-result-title">
                <span>鑽石方塊 9 連抽最佳：{{ lastResult.headline.item.rawName }}</span>
                <span class="mc-raffle-tier-badge" :class="`tier-${lastResult.headline.tier}`">
                  {{ TIER_LABELS[lastResult.headline.tier] }}
                </span>
              </div>
              <div class="mc-sim-outcome-desc">
                本次消耗 64 個鑽石方塊（576 顆鑽石），共抽得 9 項獎品：
              </div>
            </div>
          </div>
          <div class="mc-raffle-multi-grid">
            <div
              v-for="(entry, idx) in lastResult.outcomes"
              :key="`multi-${lastResult.id}-${idx}`"
              class="mc-raffle-multi-cell"
              :class="`tier-${entry.tier}`"
            >
              <img
                :src="withBase(entry.item.icon)"
                :alt="entry.item.rawName"
                class="mc-raffle-multi-icon"
              />
              <span class="mc-raffle-multi-name">{{ entry.item.rawName }}</span>
            </div>
          </div>
        </template>

        <template v-else-if="lastResult.kind === 'batch'">
          <div class="mc-draw-result-row">
            <img
              :src="withBase(lastResult.headline.item.icon)"
              :alt="lastResult.headline.item.rawName"
              class="mc-draw-result-icon"
            />
            <div class="mc-draw-result-body">
              <div class="mc-sim-outcome-title mc-draw-result-title">
                <span>快速 {{ lastResult.count }} 抽最佳：{{ lastResult.headline.item.rawName }}</span>
                <span class="mc-raffle-tier-badge" :class="`tier-${lastResult.headline.tier}`">
                  {{ TIER_LABELS[lastResult.headline.tier] }}
                </span>
                <span v-if="getItemSubtitle(lastResult.headline.item)" class="mc-raffle-sub-tag">
                  {{ getItemSubtitle(lastResult.headline.item) }}
                </span>
              </div>
              <div class="mc-sim-outcome-desc">
                {{ lastResult.summaryText }}
              </div>
              <div v-if="lastResult.pityEarned > 0" class="mc-raffle-pity-banner">
                本次快速連抽共獲得 {{ lastResult.pityEarned }} 張保底券！
              </div>
            </div>
          </div>
        </template>
      </div>

      <!-- 操作控制列 -->
      <div class="mc-sim-controls">
        <div class="mc-sim-actions-row">
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-primary-btn"
            :disabled="isDrawing"
            @click="startDraw()"
          >
            {{ isDrawing ? '抽獎中…' : primaryDrawLabel }}
          </button>

          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-skip-btn"
            :disabled="!isDrawing"
            @click="skipCurrentDraw"
          >
            跳過
          </button>

          <button
            v-if="autoLoop"
            type="button"
            class="mc-bt-tab-btn mc-sim-autoloop-stop"
            @click="stopAutoLoop"
          >
            停止自動循環
          </button>

          <label class="mc-sim-toggle">
            <input v-model="skipAnimation" type="checkbox" />
            <span>跳過動畫</span>
          </label>

          <div class="mc-sim-audio">
            <button
              type="button"
              class="mc-sim-audio-btn"
              :aria-label="isMuted || effectiveVolume === 0 ? '開啟抽獎音效' : '靜音抽獎音效'"
              :aria-pressed="isMuted || effectiveVolume === 0"
              @click="toggleMute"
            >
              {{ volumeIcon }}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              class="mc-sim-audio-slider"
              aria-label="抽獎音效音量"
              :value="effectiveVolume"
              @input="onVolumeInput"
            />
            <span class="mc-sim-audio-value">{{ effectiveVolume }}%</span>
          </div>
        </div>

        <div class="mc-sim-actions-row">
          <template v-if="props.pool === 'diamond'">
            <button
              type="button"
              class="mc-bt-tab-btn"
              :class="{ active: diamondMode === 'diamond' }"
              :disabled="isDrawing"
              @click="setDiamondMode('diamond')"
            >
              鑽石模式（1 抽）
            </button>
            <button
              type="button"
              class="mc-bt-tab-btn"
              :class="{ active: diamondMode === 'block' }"
              :disabled="isDrawing"
              @click="setDiamondMode('block')"
            >
              鑽石方塊模式（9 連抽）
            </button>
          </template>

          <button
            type="button"
            class="mc-bt-tab-btn"
            :disabled="isDrawing"
            @click="runBatchDraws(10)"
          >
            快速 10 抽
          </button>

          <button
            type="button"
            class="mc-bt-tab-btn"
            :disabled="isDrawing"
            @click="runBatchDraws(100)"
          >
            快速 100 抽
          </button>
        </div>
      </div>

      <!-- 手機版點擊詳情卡 / 操作提示 -->
      <div v-if="!isDrawing && isMobileView && selectedDetail" class="mc-mobile-detail-card">
        <div class="mc-detail-header">
          <img
            :src="withBase(selectedDetail.icon)"
            :alt="selectedDetail.rawName"
            class="mc-detail-icon"
          />
          <div class="mc-detail-title" v-html="formatRaffleText(selectedDetail.title)"></div>
          <button
            type="button"
            class="mc-detail-close"
            aria-label="關閉詳情"
            @click="selectedSlotKey = null"
          >✕</button>
        </div>
        <div v-if="selectedDetail.lore" class="mc-detail-lore" v-html="formatRaffleText(selectedDetail.lore)"></div>
        <div v-if="selectedDetail.actionLabel" class="mc-detail-actions">
          <button
            type="button"
            class="mc-detail-action"
            @click="selectedDetail.onAction?.()"
          >
            {{ selectedDetail.actionLabel }}
          </button>
        </div>
      </div>
      <div v-else-if="isMobileView" class="mc-mobile-hint">
        {{
          props.pool === 'diamond'
            ? '點擊上方抽獎券或下方按鈕模擬鑽石抽獎；點擊各獎品可查看出現機率'
            : '點擊上方抽獎券或下方按鈕模擬貓幣抽獎；點擊各獎品可查看出現機率'
        }}
      </div>

      <!-- 可折疊獎品清單面板 -->
      <div
        v-if="showPrizesPanel"
        class="mc-draw-odds-panel"
        role="region"
        :aria-label="props.pool === 'diamond' ? '全部 90 項鑽石抽獎獎品清單' : '全部 178 項貓幣抽獎獎品清單'"
      >
        <div class="mc-draw-odds-header">
          <span class="mc-draw-odds-title">
            {{ props.pool === 'diamond' ? '全部 90 項鑽石抽獎獎品清單' : '全部 178 項貓幣抽獎獎品清單' }}
          </span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-draw-odds-close"
            @click="showPrizesPanel = false"
          >
            收合
          </button>
        </div>

        <CatRealmRafflePrizes :pool="props.pool" />
      </div>

      <!-- 累計模擬統計卡片 -->
      <div v-if="stats.totalDraws > 0" class="mc-sim-stats">
        <div class="mc-sim-stats-header">
          <span class="mc-sim-stats-title">累計抽獎統計</span>
          <button
            type="button"
            class="mc-bt-tab-btn mc-sim-stats-reset"
            :disabled="isDrawing"
            @click="resetStats"
          >
            重置統計
          </button>
        </div>

        <div
          class="mc-sim-stats-grid"
          :class="{ 'is-coin-grid': props.pool === 'coin' }"
        >
          <template v-if="props.pool === 'diamond'">
            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">抽獎次數</div>
              <div class="mc-sim-stat-value">{{ stats.totalDraws.toLocaleString('en-US') }} 次</div>
              <div class="mc-sim-stat-sub">
                特獎 {{ stats.mythicCount }} · 傳說 {{ stats.legendaryCount }} · 稀有 {{ stats.rareCount }} · 一般 {{ stats.commonCount }}
              </div>
            </div>

            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">累計花費</div>
              <div class="mc-sim-stat-value">{{ totalDiamondSpent.toLocaleString('en-US') }} 鑽石</div>
              <div class="mc-sim-stat-sub">
                折合鑽石方塊 {{ formattedBlockEquivalent }} 個
              </div>
            </div>

            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">已抽到獎品種數</div>
              <div class="mc-sim-stat-value">
                {{ uniquePrizeCount }} / {{ totalPoolSize }} 種
              </div>
              <div class="mc-sim-stat-sub">
                玩偶圖鑑 {{ uniquePlushCount }} / 89 種
              </div>
            </div>
          </template>

          <template v-else>
            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">抽獎次數</div>
              <div class="mc-sim-stat-value">{{ stats.totalDraws.toLocaleString('en-US') }} 次</div>
              <div class="mc-sim-stat-sub">
                頭獎 {{ stats.jackpotCount }} · 極稀有 {{ stats.specialCount }} · 造型 {{ stats.styleCount }} · 頭飾 {{ stats.headgearCount }}
              </div>
            </div>

            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">累計花費</div>
              <div class="mc-sim-stat-value">
                {{ (stats.totalDraws * COIN_DRAW_COST).toLocaleString('en-US') }} 貓幣
              </div>
              <div class="mc-sim-stat-sub">
                每抽 {{ COIN_DRAW_COST }} 貓幣
              </div>
            </div>

            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">保底券</div>
              <div class="mc-sim-stat-value">累計 {{ pityTickets }} 張</div>
              <div class="mc-sim-stat-sub">
                再 {{ remainingForPity }} 抽送 1 張
              </div>
            </div>

            <div class="mc-sim-stat-item">
              <div class="mc-sim-stat-label">已抽到獎品種數</div>
              <div class="mc-sim-stat-value">
                {{ uniquePrizeCount }} / {{ totalPoolSize }} 種
              </div>
              <div class="mc-sim-stat-sub">
                飾品圖鑑 {{ uniqueAccessoryCount }} / 98 種
              </div>
            </div>
          </template>
        </div>

        <!-- 抽到的獎品統計清單 -->
        <div class="mc-draw-island-stats">
          <div class="mc-draw-island-stats-header">
            <span class="mc-draw-island-stats-title">抽到的獎品</span>
            <div class="mc-draw-filter-group" role="group" aria-label="篩選抽到的獎品稀有度">
              <button
                v-for="tab in filterTabs"
                :key="tab.id"
                type="button"
                class="mc-bt-tab-btn mc-draw-filter-btn"
                :class="{ active: prizeFilter === tab.id }"
                @click="prizeFilter = tab.id"
              >
                {{ tab.label }} ({{ tab.count }})
              </button>
            </div>
          </div>

          <div v-if="filteredPrizeStats.length > 0" class="mc-draw-island-list">
            <div
              v-for="entry in filteredPrizeStats"
              :key="entry.item.id"
              class="mc-draw-island-row"
            >
              <img
                :src="withBase(entry.item.icon)"
                :alt="entry.item.rawName"
                class="mc-draw-island-icon"
              />
              <div class="mc-draw-island-info">
                <div class="mc-draw-island-name-line">
                  <span class="mc-draw-island-name">{{ entry.item.rawName }}</span>
                  <span class="mc-raffle-tier-badge" :class="`tier-${entry.tier}`">
                    {{ TIER_LABELS[entry.tier] }}
                  </span>
                </div>
                <div
                  v-if="getItemSubtitle(entry.item)"
                  class="mc-draw-island-size-line"
                >
                  {{ getItemSubtitle(entry.item) }}
                </div>
              </div>
              <div class="mc-draw-island-metrics">
                <div class="mc-draw-island-count">
                  ×{{ entry.count }}
                  <span class="mc-draw-island-pct">({{ formatSharePercent(entry.count) }}%)</span>
                </div>
                <div class="mc-draw-island-theory">理論 {{ entry.item.rate }}</div>
              </div>
            </div>
          </div>
          <div v-else class="mc-draw-island-empty">
            此分類目前尚未抽到任何獎品
          </div>
        </div>
      </div>
    </div>

    <!-- Minecraft 經典黑紫 Tooltip 懸浮窗 -->
    <div
      ref="tooltipRef"
      class="mc-floating-tooltip mc-draw-tooltip"
      :class="{ visible: tooltip.visible, 'placement-bottom': tooltip.placement === 'bottom' }"
      :style="{ left: tooltip.x + 'px', top: tooltip.y + 'px' }"
    >
      <div class="tooltip-title" v-html="formatRaffleText(tooltip.title)"></div>
      <div v-if="tooltip.lore" class="tooltip-lore" v-html="formatRaffleText(tooltip.lore)"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type { RafflePoolId, RafflePrizeItem } from '../data/raffleData'
import { createLandDrawAudioPlayer } from '../utils/landDrawAudio'
import {
  AUTO_LOOP_DELAY_MS,
  AUTO_LOOP_SKIP_DELAY_MS,
  COIN_DRAW_COST,
  COIN_PITY_THRESHOLD,
  DIAMOND_BLOCK_COST,
  DIAMOND_BLOCK_DRAW_COUNT,
  DIAMOND_DRAW_COST,
  TIER_LABELS,
  buildRaffleSpinPlan,
  getIdleReelItems,
  getItemSubtitle,
  getPoolEntries,
  pickHeadlineOutcome,
  rollRaffleOutcome,
  type DiamondDrawMode,
  type RafflePoolEntry,
  type RaffleSpinPlan,
  type RaffleTier
} from '../utils/raffleSimulator'
import { formatMinecraftText, type InlineEmojiEntry } from '../utils/minecraftText'
import { useMcTooltip } from '../utils/useMcTooltip'

interface ReelSlotView {
  col: number
  key: string
  item: RafflePrizeItem | null
}

type ResultBannerRecord =
  | {
      kind: 'single'
      id: number
      headline: RafflePoolEntry
      pityEarned: number
    }
  | {
      kind: 'multi9'
      id: number
      headline: RafflePoolEntry
      outcomes: RafflePoolEntry[]
    }
  | {
      kind: 'batch'
      id: number
      count: number
      headline: RafflePoolEntry
      summaryText: string
      pityEarned: number
    }

interface PrizeStatRecord {
  item: RafflePrizeItem
  tier: RaffleTier
  tierRank: number
  count: number
  lastOrder: number
}

interface MobileSelectedDetail {
  icon: string
  rawName: string
  title: string
  lore: string
  actionLabel?: string
  onAction?: () => void
}

type PrizeFilterId =
  | 'all'
  | 'mythic'
  | 'legendary'
  | 'rare'
  | 'common'
  | 'coin-rare'
  | 'style'
  | 'headgear'

const AUDIO_STORAGE_KEY = 'catrealm-raffle-sim-audio'
const TICK_SOUND_PITCH = 1.0

const props = defineProps<{
  pool: RafflePoolId
}>()

const { tooltipRef, tooltip, isMobileView, showTooltip, hideTooltip } = useMcTooltip()
const audioPlayer = createLandDrawAudioPlayer(withBase)

const volume = ref(70)
const isMuted = ref(false)
const effectiveVolume = computed(() => (isMuted.value ? 0 : volume.value))
const volumeIcon = computed(() => {
  if (isMuted.value || volume.value === 0) return '🔇'
  if (volume.value < 50) return '🔉'
  return '🔊'
})

const isDrawing = ref(false)
const autoLoop = ref(false)
const skipAnimation = ref(false)
const diamondMode = ref<DiamondDrawMode>('diamond')
const showPrizesPanel = ref(false)
const selectedSlotKey = ref<string | null>(null)
const prizeFilter = ref<PrizeFilterId>('all')

const activePlan = ref<RaffleSpinPlan | null>(null)
const batchReelItems = ref<(RafflePrizeItem | null)[] | null>(null)
const headIndex = ref(0)
const multiClaimIndex = ref<number | null>(null)
const lastResult = ref<ResultBannerRecord | null>(null)

const pityProgress = ref(0)
const pityTickets = ref(0)

let drawSeq = 0
let drawTimers: number[] = []
let autoLoopTimer: number | null = null
let audioPreloaded = false
const preloadedPools = new Set<RafflePoolId>()

const stats = reactive({
  totalDraws: 0,
  mythicCount: 0,
  legendaryCount: 0,
  rareCount: 0,
  commonCount: 0,
  jackpotCount: 0,
  specialCount: 0,
  styleCount: 0,
  headgearCount: 0
})

const prizeStatsMap = ref<Record<string, PrizeStatRecord>>({})

const inlineEmojiMap: Record<string, InlineEmojiEntry> = {
  click: { src: withBase('/textures/emoji/click.png'), alt: '點擊' },
  close: { src: withBase('/textures/emoji/close.png'), alt: '無' },
  check: { src: withBase('/textures/emoji/check.png'), alt: '已選擇' },
  on: { src: withBase('/textures/emoji/on.png'), alt: '開啟' },
  off: { src: withBase('/textures/emoji/off.png'), alt: '關閉' },
  currency: { src: withBase('/textures/emoji/currency.png'), alt: '貓幣', className: 'mc-inline-emoji-coin' },
  diamond: { src: withBase('/textures/emoji/diamond.png'), alt: '鑽石', className: 'mc-inline-emoji-coin' },
  diamond_block: {
    src: withBase('/textures/emoji/diamond_block.png'),
    alt: '鑽石方塊',
    className: 'mc-inline-emoji-coin'
  }
}

function formatRaffleText(text: string): string {
  return formatMinecraftText(text, inlineEmojiMap)
}

const remainingForPity = computed(() => COIN_PITY_THRESHOLD - pityProgress.value)
const totalPoolSize = computed(() => getPoolEntries(props.pool).length)
const isBlockMode = computed(() => props.pool === 'diamond' && diamondMode.value === 'block')

const primaryDrawLabel = computed(() => {
  if (isBlockMode.value) return '連抽 9 次'
  return '開始抽獎'
})

const drawingStatusTitle = computed(() => {
  if (props.pool === 'diamond') {
    return isBlockMode.value ? '鑽石方塊 9 連抽中…' : '鑽石抽獎中…'
  }
  return '貓幣抽獎中…'
})

const totalDiamondSpent = computed(() => stats.totalDraws * DIAMOND_DRAW_COST)
const formattedBlockEquivalent = computed(() => {
  const blocks = totalDiamondSpent.value / 9
  return Number.isInteger(blocks) ? blocks.toLocaleString('en-US') : blocks.toFixed(1)
})

function toggleMute() {
  if (isMuted.value) {
    isMuted.value = false
    if (volume.value === 0) {
      volume.value = 70
    }
  } else {
    isMuted.value = true
  }
}

function onVolumeInput(event: Event) {
  const next = Number((event.target as HTMLInputElement).value)
  if (!Number.isFinite(next)) return
  const clamped = Math.max(0, Math.min(100, Math.round(next)))
  if (clamped === 0) {
    isMuted.value = true
    return
  }
  volume.value = clamped
  if (isMuted.value) {
    isMuted.value = false
  }
}

watch(
  effectiveVolume,
  (nextVol) => {
    audioPlayer.setVolume(nextVol / 100)
  },
  { immediate: true }
)

watch([volume, isMuted], ([nextVol, nextMuted]) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      AUDIO_STORAGE_KEY,
      JSON.stringify({ volume: nextVol, muted: nextMuted })
    )
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
})

watch(isMobileView, (mobile) => {
  if (!mobile) {
    selectedSlotKey.value = null
  }
})

watch(skipAnimation, (shouldSkip) => {
  if (shouldSkip && isDrawing.value) {
    skipCurrentDraw()
  }
})

watch(
  () => props.pool,
  () => {
    resetStats()
    showPrizesPanel.value = false
    preloadAssets(props.pool)
  }
)

function clearDrawTimers() {
  if (typeof window !== 'undefined') {
    for (const id of drawTimers) {
      window.clearTimeout(id)
    }
  }
  drawTimers = []
}

function clearAutoLoopTimer() {
  if (autoLoopTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(autoLoopTimer)
  }
  autoLoopTimer = null
}

function preloadAssets(pool: RafflePoolId) {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return
  if (preloadedPools.has(pool)) return
  preloadedPools.add(pool)

  const seen = new Set<string>()
  const paths = [
    ...getPoolEntries(pool).map((entry) => entry.item.icon),
    '/textures/item/menu/ticket_off.png',
    '/textures/item/menu/ticket_on.png',
    '/textures/item/menu/list_on.png',
    '/textures/item/menu/raffle/auto_loop_on.png',
    '/textures/item/menu/raffle/auto_loop_off.png',
    '/textures/item/menu/raffle/diamond_mode.png'
  ]
  for (const rawPath of paths) {
    const src = withBase(rawPath)
    if (seen.has(src)) continue
    seen.add(src)
    const img = new Image()
    img.src = src
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  try {
    const saved = window.localStorage.getItem(AUDIO_STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as { volume?: unknown; muted?: unknown }
      if (typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)) {
        volume.value = Math.max(0, Math.min(100, Math.round(parsed.volume)))
      }
      if (typeof parsed.muted === 'boolean') {
        isMuted.value = parsed.muted
      }
    }
  } catch {
    // Ignore storage read errors.
  }
  audioPlayer.setVolume(effectiveVolume.value / 100)
  preloadAssets(props.pool)
})

onBeforeUnmount(() => {
  clearDrawTimers()
  clearAutoLoopTimer()
  audioPlayer.dispose()
})

const reelSlots = computed<ReelSlotView[]>(() => {
  if (batchReelItems.value) {
    return batchReelItems.value.map((item, col) => ({
      col,
      key: `slot-${col}`,
      item
    }))
  }

  const plan = activePlan.value
  if (!plan || plan.pool !== props.pool) {
    return getIdleReelItems(props.pool).map((item, col) => ({
      col,
      key: `slot-${col}`,
      item
    }))
  }

  if (plan.outcomes.length > 1 && multiClaimIndex.value !== null) {
    const claimIdx = multiClaimIndex.value
    return Array.from({ length: 9 }, (_, col) => ({
      col,
      key: `slot-${col}`,
      item: col < 4 ? null : (plan.strip[plan.finalHeadIndex + claimIdx + col] ?? null)
    }))
  }

  const start = Math.max(0, Math.min(headIndex.value, plan.finalHeadIndex))
  const windowItems = plan.strip.slice(start, start + 9)
  return Array.from({ length: 9 }, (_, col) => ({
    col,
    key: `slot-${col}`,
    item: windowItems[col] ?? null
  }))
})

const claimingProgressOutcomes = computed<RafflePoolEntry[]>(() => {
  if (!isDrawing.value || multiClaimIndex.value === null) return []
  const plan = activePlan.value
  if (!plan || plan.outcomes.length <= 1) return []
  return plan.outcomes.slice(0, multiClaimIndex.value + 1)
})

function buildSlotTooltip(slot: ReelSlotView): { title: string; lore: string } | null {
  if (!slot.item) return null
  if (!isDrawing.value && lastResult.value) {
    const result = lastResult.value
    if (result.kind === 'multi9') {
      if (slot.col === 4) {
        return {
          title: slot.item.name,
          lore: `&a本次 9 連抽第 9 抽\n\n${slot.item.lore}`
        }
      }
      return {
        title: slot.item.name,
        lore: slot.item.lore
      }
    }
    if (slot.col === 4 && result.headline.item.id === slot.item.id) {
      const prefix = result.kind === 'batch' ? '&a本次快速連抽最佳' : '&a本次抽中'
      return {
        title: slot.item.name,
        lore: `${prefix}\n\n${slot.item.lore}`
      }
    }
  }
  return {
    title: slot.item.name,
    lore: slot.item.lore
  }
}

function getAutoLoopTooltipContent(): { title: string; lore: string } {
  return {
    title: autoLoop.value ? '[on] &a自動循環' : '[off] &c自動循環',
    lore: '[click] &f切換自動循環開關'
  }
}

function getDiamondModeTooltipContent(): { title: string; lore: string } {
  return {
    title: '&f抽獎模式',
    lore: isBlockMode.value
      ? '    &7鑽石模式（&#2cbaa864 [diamond] &7抽 1 次）\n' +
        '[check] &f鑽石方塊模式（&#2cbaa864 [diamond_block] &f連抽 9 次）\n\n' +
        '[click] &f切換模式'
      : '[check] &f鑽石模式（&#2cbaa864 [diamond] &f抽 1 次）\n' +
        '    &7鑽石方塊模式（&#2cbaa864 [diamond_block] &7連抽 9 次）\n\n' +
        '[click] &f切換模式'
  }
}

function getTicketTooltipContent(): { title: string; lore: string } {
  if (isDrawing.value) {
    return {
      title: '&#787878抽獎進行中...',
      lore: ''
    }
  }
  if (props.pool === 'diamond') {
    return {
      title: isBlockMode.value ? '[click] &f連抽 9 次' : '[click] &f抽一次',
      lore: isBlockMode.value
        ? '&#2cbaa864 [diamond_block] &f/ 連抽 9 次\n\n[close] &c不會累積保底券'
        : '&#2cbaa864 [diamond] &f/ 每次\n\n[close] &c不會累積保底券'
    }
  }
  const pityLine =
    pityTickets.value > 0 ? `\n&a目前持有保底券 ${pityTickets.value} 張` : ''
  return {
    title: '[click] &f抽一次',
    lore: `&6${COIN_DRAW_COST} [currency] &f/ 每次\n&f再 ${remainingForPity.value} 抽獲得一張保底券${pityLine}`
  }
}

const selectedDetail = computed<MobileSelectedDetail | null>(() => {
  if (!isMobileView.value || isDrawing.value || !selectedSlotKey.value) return null

  if (selectedSlotKey.value === 'auto-loop') {
    const content = getAutoLoopTooltipContent()
    return {
      icon: autoLoop.value
        ? '/textures/item/menu/raffle/auto_loop_on.png'
        : '/textures/item/menu/raffle/auto_loop_off.png',
      rawName: '自動循環',
      title: content.title,
      lore: content.lore,
      actionLabel: autoLoop.value ? '關閉自動循環' : '開啟自動循環',
      onAction: () => {
        toggleAutoLoopState()
      }
    }
  }

  if (selectedSlotKey.value === 'diamond-mode' && props.pool === 'diamond') {
    const content = getDiamondModeTooltipContent()
    return {
      icon: '/textures/item/menu/raffle/diamond_mode.png',
      rawName: '抽獎模式',
      title: content.title,
      lore: content.lore,
      actionLabel: isBlockMode.value ? '切換為鑽石模式（1 抽）' : '切換為鑽石方塊模式（9 連抽）',
      onAction: () => {
        setDiamondMode(isBlockMode.value ? 'diamond' : 'block')
      }
    }
  }

  if (selectedSlotKey.value === 'ticket') {
    const content = getTicketTooltipContent()
    return {
      icon: '/textures/item/menu/ticket_on.png',
      rawName: primaryDrawLabel.value,
      title: content.title,
      lore: content.lore,
      actionLabel: `${primaryDrawLabel.value} →`,
      onAction: () => startDraw()
    }
  }

  if (selectedSlotKey.value === 'prizes') {
    return {
      icon: '/textures/item/menu/list_on.png',
      rawName: '獎品清單',
      title: '[click] &f獎品清單',
      lore: `&7點擊展開／收合全部 ${totalPoolSize.value} 項獎品清單`,
      actionLabel: showPrizesPanel.value ? '收合獎品清單' : '展開獎品清單 ↓',
      onAction: () => {
        showPrizesPanel.value = !showPrizesPanel.value
      }
    }
  }

  const slot = reelSlots.value.find((s) => s.key === selectedSlotKey.value)
  if (!slot || !slot.item) return null
  const content = buildSlotTooltip(slot)
  if (!content) return null
  return {
    icon: slot.item.icon,
    rawName: slot.item.rawName,
    title: content.title,
    lore: content.lore
  }
})

function ensureAudioPreloaded() {
  if (!audioPreloaded) {
    audioPreloaded = true
    audioPlayer.preload()
  }
}

function addOutcomeToStats(entry: RafflePoolEntry): number {
  drawSeq += 1

  let pityEarned = 0
  stats.totalDraws += 1
  if (entry.tier === 'mythic') stats.mythicCount += 1
  else if (entry.tier === 'legendary') stats.legendaryCount += 1
  else if (entry.tier === 'rare') stats.rareCount += 1
  else if (entry.tier === 'common') stats.commonCount += 1
  else if (entry.tier === 'jackpot') stats.jackpotCount += 1
  else if (entry.tier === 'special') stats.specialCount += 1
  else if (entry.tier === 'style') stats.styleCount += 1
  else if (entry.tier === 'headgear') stats.headgearCount += 1

  if (props.pool === 'coin') {
    const nextProgress = pityProgress.value + 1
    if (nextProgress >= COIN_PITY_THRESHOLD) {
      pityProgress.value = nextProgress - COIN_PITY_THRESHOLD
      pityTickets.value += 1
      pityEarned = 1
    } else {
      pityProgress.value = nextProgress
    }
  }

  const nextMap = { ...prizeStatsMap.value }
  const existing = nextMap[entry.item.id]
  if (existing) {
    nextMap[entry.item.id] = {
      ...existing,
      count: existing.count + 1,
      lastOrder: drawSeq
    }
  } else {
    nextMap[entry.item.id] = {
      item: entry.item,
      tier: entry.tier,
      tierRank: entry.tierRank,
      count: 1,
      lastOrder: drawSeq
    }
  }
  prizeStatsMap.value = nextMap

  return pityEarned
}

function scheduleNextAutoLoop() {
  clearAutoLoopTimer()
  if (!autoLoop.value || typeof window === 'undefined') return
  const delay = skipAnimation.value ? AUTO_LOOP_SKIP_DELAY_MS : AUTO_LOOP_DELAY_MS
  autoLoopTimer = window.setTimeout(() => {
    autoLoopTimer = null
    if (!autoLoop.value || isDrawing.value) return
    startDraw(true)
  }, delay)
}

function finalizeDraw(plan: RaffleSpinPlan) {
  clearDrawTimers()
  isDrawing.value = false
  batchReelItems.value = null
  headIndex.value = plan.finalHeadIndex
  if (plan.outcomes.length > 1) {
    multiClaimIndex.value = plan.outcomes.length - 1
  }

  let pityEarned = 0
  for (const entry of plan.outcomes) {
    pityEarned += addOutcomeToStats(entry)
  }

  drawSeq += 1
  if (plan.outcomes.length > 1) {
    lastResult.value = {
      kind: 'multi9',
      id: drawSeq,
      headline: plan.headlineOutcome,
      outcomes: plan.outcomes
    }
  } else {
    lastResult.value = {
      kind: 'single',
      id: drawSeq,
      headline: plan.headlineOutcome,
      pityEarned
    }
  }

  audioPlayer.play('result', 1.0)

  if (autoLoop.value) {
    scheduleNextAutoLoop()
  }
}

function startDraw(fromAutoLoop = false) {
  if (isDrawing.value) return
  if (!fromAutoLoop) {
    clearAutoLoopTimer()
  }
  clearDrawTimers()
  selectedSlotKey.value = null
  batchReelItems.value = null
  multiClaimIndex.value = null
  hideTooltip()
  ensureAudioPreloaded()

  const drawCount: 1 | 9 = isBlockMode.value ? DIAMOND_BLOCK_DRAW_COUNT : 1
  const plan = buildRaffleSpinPlan(props.pool, drawCount)
  activePlan.value = plan

  if (skipAnimation.value || typeof window === 'undefined') {
    finalizeDraw(plan)
    return
  }

  isDrawing.value = true
  headIndex.value = 0

  plan.stepDelaysMs.forEach((delayMs, idx) => {
    const stepNumber = idx + 1
    drawTimers.push(
      window.setTimeout(() => {
        if (!isDrawing.value) return
        headIndex.value = stepNumber
        audioPlayer.play('tick', TICK_SOUND_PITCH)
      }, delayMs)
    )
  })

  if (plan.claimDelaysMs.length > 1) {
    for (let claimIdx = 0; claimIdx < plan.claimDelaysMs.length - 1; claimIdx += 1) {
      drawTimers.push(
        window.setTimeout(() => {
          if (!isDrawing.value) return
          headIndex.value = plan.finalHeadIndex
          multiClaimIndex.value = claimIdx
          audioPlayer.play('result', 1.0)
        }, plan.claimDelaysMs[claimIdx])
      )
    }
    drawTimers.push(
      window.setTimeout(() => {
        if (!isDrawing.value) return
        finalizeDraw(plan)
      }, plan.claimDelaysMs[plan.claimDelaysMs.length - 1])
    )
  } else {
    drawTimers.push(
      window.setTimeout(() => {
        if (!isDrawing.value) return
        finalizeDraw(plan)
      }, plan.resultDelayMs)
    )
  }
}

function skipCurrentDraw() {
  if (!isDrawing.value || !activePlan.value) return
  audioPlayer.stopAll()
  finalizeDraw(activePlan.value)
}

function stopAutoLoop() {
  autoLoop.value = false
  clearAutoLoopTimer()
}

function toggleAutoLoopState() {
  autoLoop.value = !autoLoop.value
  if (autoLoop.value) {
    if (!isDrawing.value) {
      startDraw()
    }
  } else {
    clearAutoLoopTimer()
  }
}

function setDiamondMode(mode: DiamondDrawMode) {
  if (isDrawing.value || props.pool !== 'diamond') return
  diamondMode.value = mode
}

function buildBatchSummaryText(outcomes: readonly RafflePoolEntry[]): string {
  const counts: Record<RaffleTier, number> = {
    mythic: 0,
    legendary: 0,
    rare: 0,
    common: 0,
    jackpot: 0,
    special: 0,
    style: 0,
    headgear: 0
  }
  for (const entry of outcomes) {
    counts[entry.tier] += 1
  }
  if (props.pool === 'diamond') {
    return `共抽 ${outcomes.length} 次（花費 ${(outcomes.length * DIAMOND_DRAW_COST).toLocaleString('en-US')} 鑽石）：特獎 ${counts.mythic} · 傳說 ${counts.legendary} · 稀有 ${counts.rare} · 一般 ${counts.common}`
  }
  return `共抽 ${outcomes.length} 次（花費 ${(outcomes.length * COIN_DRAW_COST).toLocaleString('en-US')} 貓幣）：頭獎 ${counts.jackpot} · 極稀有 ${counts.special} · 造型 ${counts.style} · 頭飾 ${counts.headgear}`
}

function runBatchDraws(count: 10 | 100) {
  if (isDrawing.value) return
  stopAutoLoop()
  clearDrawTimers()
  selectedSlotKey.value = null
  multiClaimIndex.value = null
  hideTooltip()
  ensureAudioPreloaded()

  const outcomes: RafflePoolEntry[] = []
  let pityEarned = 0
  for (let i = 0; i < count; i += 1) {
    const entry = rollRaffleOutcome(props.pool)
    outcomes.push(entry)
    pityEarned += addOutcomeToStats(entry)
  }

  const headline = pickHeadlineOutcome(outcomes)
  const idleTemplate = getIdleReelItems(props.pool)
  idleTemplate[4] = headline.item
  activePlan.value = null
  batchReelItems.value = idleTemplate

  drawSeq += 1
  lastResult.value = {
    kind: 'batch',
    id: drawSeq,
    count,
    headline,
    summaryText: buildBatchSummaryText(outcomes),
    pityEarned
  }

  audioPlayer.play('result', 1.0)
}

function resetStats() {
  if (isDrawing.value) return
  stopAutoLoop()
  clearDrawTimers()
  activePlan.value = null
  batchReelItems.value = null
  headIndex.value = 0
  multiClaimIndex.value = null
  lastResult.value = null
  selectedSlotKey.value = null
  prizeFilter.value = 'all'
  pityProgress.value = 0
  pityTickets.value = 0
  stats.totalDraws = 0
  stats.mythicCount = 0
  stats.legendaryCount = 0
  stats.rareCount = 0
  stats.commonCount = 0
  stats.jackpotCount = 0
  stats.specialCount = 0
  stats.styleCount = 0
  stats.headgearCount = 0
  prizeStatsMap.value = {}
}

const sortedPrizeStats = computed<PrizeStatRecord[]>(() =>
  Object.values(prizeStatsMap.value).sort((a, b) => {
    if (a.tierRank !== b.tierRank) return a.tierRank - b.tierRank
    if (b.count !== a.count) return b.count - a.count
    return b.lastOrder - a.lastOrder
  })
)

const uniquePrizeCount = computed(() => sortedPrizeStats.value.length)
const uniquePlushCount = computed(
  () => sortedPrizeStats.value.filter((entry) => entry.item.id.startsWith('plush_')).length
)
const uniqueAccessoryCount = computed(
  () => sortedPrizeStats.value.filter((entry) => entry.tier !== 'headgear').length
)

const filterTabs = computed(() => {
  const all = sortedPrizeStats.value
  if (props.pool === 'diamond') {
    return [
      { id: 'all' as PrizeFilterId, label: '全部', count: all.length },
      {
        id: 'mythic' as PrizeFilterId,
        label: '特獎',
        count: all.filter((e) => e.tier === 'mythic').length
      },
      {
        id: 'legendary' as PrizeFilterId,
        label: '傳說',
        count: all.filter((e) => e.tier === 'legendary').length
      },
      {
        id: 'rare' as PrizeFilterId,
        label: '稀有',
        count: all.filter((e) => e.tier === 'rare').length
      },
      {
        id: 'common' as PrizeFilterId,
        label: '一般',
        count: all.filter((e) => e.tier === 'common').length
      }
    ]
  }
  return [
    { id: 'all' as PrizeFilterId, label: '全部', count: all.length },
    {
      id: 'coin-rare' as PrizeFilterId,
      label: '頭獎與稀有',
      count: all.filter((e) => e.tier === 'jackpot' || e.tier === 'special').length
    },
    {
      id: 'style' as PrizeFilterId,
      label: '自訂造型',
      count: all.filter((e) => e.tier === 'style').length
    },
    {
      id: 'headgear' as PrizeFilterId,
      label: '仿系列頭飾',
      count: all.filter((e) => e.tier === 'headgear').length
    }
  ]
})

const filteredPrizeStats = computed<PrizeStatRecord[]>(() => {
  if (prizeFilter.value === 'all') return sortedPrizeStats.value
  if (prizeFilter.value === 'coin-rare') {
    return sortedPrizeStats.value.filter(
      (entry) => entry.tier === 'jackpot' || entry.tier === 'special'
    )
  }
  return sortedPrizeStats.value.filter((entry) => entry.tier === prizeFilter.value)
})

function formatSharePercent(count: number): string {
  if (stats.totalDraws <= 0) return '0.0'
  return ((count / stats.totalDraws) * 100).toFixed(1)
}

function onReelSlotHover(event: MouseEvent | FocusEvent, slot: ReelSlotView) {
  if (isDrawing.value || isMobileView.value) {
    hideTooltip()
    return
  }
  const content = buildSlotTooltip(slot)
  if (!content) {
    hideTooltip()
    return
  }
  showTooltip(event as MouseEvent, content.title, content.lore)
}

function onReelSlotClick(slot: ReelSlotView) {
  if (isDrawing.value || !slot.item || !isMobileView.value) return
  selectedSlotKey.value = selectedSlotKey.value === slot.key ? null : slot.key
}

function onAutoLoopHover(event: MouseEvent | FocusEvent) {
  if (isMobileView.value) return
  const content = getAutoLoopTooltipContent()
  showTooltip(event as MouseEvent, content.title, content.lore)
}

async function onAutoLoopClick(event: MouseEvent | KeyboardEvent) {
  if (isMobileView.value && selectedSlotKey.value !== 'auto-loop') {
    selectedSlotKey.value = 'auto-loop'
    return
  }
  toggleAutoLoopState()
  if (!isMobileView.value) {
    await nextTick()
    const content = getAutoLoopTooltipContent()
    showTooltip(event as MouseEvent, content.title, content.lore)
  }
}

function onDiamondModeHover(event: MouseEvent | FocusEvent) {
  if (isMobileView.value || props.pool !== 'diamond') return
  const content = getDiamondModeTooltipContent()
  showTooltip(event as MouseEvent, content.title, content.lore)
}

async function onDiamondModeClick(event: MouseEvent | KeyboardEvent) {
  if (isDrawing.value || props.pool !== 'diamond') return
  if (isMobileView.value && selectedSlotKey.value !== 'diamond-mode') {
    selectedSlotKey.value = 'diamond-mode'
    return
  }
  setDiamondMode(isBlockMode.value ? 'diamond' : 'block')
  if (!isMobileView.value) {
    await nextTick()
    const content = getDiamondModeTooltipContent()
    showTooltip(event as MouseEvent, content.title, content.lore)
  }
}

function onTicketHover(event: MouseEvent | FocusEvent) {
  if (isMobileView.value) return
  const content = getTicketTooltipContent()
  showTooltip(event as MouseEvent, content.title, content.lore)
}

function onTicketClick() {
  if (isDrawing.value) return
  if (isMobileView.value && selectedSlotKey.value !== 'ticket') {
    selectedSlotKey.value = 'ticket'
    return
  }
  startDraw()
}

function onPrizesHover(event: MouseEvent | FocusEvent) {
  if (isMobileView.value) return
  showTooltip(
    event as MouseEvent,
    '[click] &f獎品清單',
    `&7點擊展開／收合全部 ${totalPoolSize.value} 項獎品清單`
  )
}

function onPrizesClick() {
  if (isMobileView.value && selectedSlotKey.value !== 'prizes') {
    selectedSlotKey.value = 'prizes'
    return
  }
  showPrizesPanel.value = !showPrizesPanel.value
  hideTooltip()
}
</script>

<style scoped>
.mc-raffle-sim-container {
  width: 100%;
  max-width: 528px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 核心畫布：176x72，3 倍像素比 (528x216) */
.mc-raffle-sim-canvas {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 528px;
  height: auto;
  aspect-ratio: 176 / 72;
}

.mc-raffle-sim-canvas::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--mc-gui-bg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.45));
}

.mc-draw-slot,
.mc-draw-btn {
  z-index: 1;
}

.mc-draw-slot {
  cursor: default;
}

.mc-draw-slot.is-spinning {
  pointer-events: none;
}

.mc-draw-slot.is-claiming {
  box-shadow: inset 0 0 0 2px rgba(62, 232, 224, 0.9);
  background-color: rgba(62, 232, 224, 0.2);
}

.mc-draw-btn {
  cursor: pointer;
}

.mc-draw-btn.is-disabled {
  cursor: wait;
}

.mc-draw-slot.selected .mc-slot-highlight,
.mc-draw-btn.selected .mc-slot-highlight {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 0 0 2px #ffaa00;
}

@media (hover: hover) {
  .mc-draw-slot.has-item:not(.is-spinning):hover .mc-slot-highlight,
  .mc-draw-btn:not(.is-disabled):hover .mc-slot-highlight {
    opacity: 1;
  }
}

@media (max-width: 768px), (hover: none), (pointer: coarse) {
  .mc-draw-slot.has-item {
    cursor: pointer;
  }
}

.mc-draw-tooltip .tooltip-lore {
  margin-top: 8px;
}

/* 狀態 / 結果橫幅 */
.mc-sim-outcome {
  width: 100%;
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
  user-select: text;
  animation: mc-outcome-in 0.18s ease-out;
}

@keyframes mc-outcome-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mc-sim-outcome.is-drawing {
  border-color: var(--vp-c-warning-1, #e5a93c);
  background: var(--vp-c-warning-soft, rgba(229, 169, 60, 0.12));
}

.mc-sim-outcome.is-result.tier-mythic,
.mc-sim-outcome.is-result.tier-jackpot {
  border-color: #ec4899;
  background: rgba(236, 72, 153, 0.12);
}

.mc-sim-outcome.is-result.tier-legendary,
.mc-sim-outcome.is-result.tier-special {
  border-color: #06b6d4;
  background: rgba(6, 182, 212, 0.11);
}

.mc-sim-outcome.is-result.tier-rare,
.mc-sim-outcome.is-result.tier-style {
  border-color: #eab308;
  background: rgba(234, 179, 8, 0.11);
}

.mc-sim-outcome.is-result.tier-common,
.mc-sim-outcome.is-result.tier-headgear {
  border-color: var(--vp-c-green-1, #18a058);
  background: var(--vp-c-green-soft, rgba(24, 160, 88, 0.1));
}

.mc-draw-result-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mc-draw-result-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-draw-result-body {
  flex: 1;
  min-width: 0;
}

.mc-sim-outcome-title {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.mc-sim-outcome.is-drawing .mc-sim-outcome-title {
  color: var(--vp-c-warning-1, #c68618);
}

.mc-draw-result-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mc-sim-outcome-desc {
  margin-top: 3px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.mc-raffle-pity-banner {
  margin-top: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: #ec4899;
}

.mc-raffle-tier-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.4;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.mc-raffle-tier-badge.tier-mythic,
.mc-raffle-tier-badge.tier-jackpot {
  border-color: rgba(236, 72, 153, 0.5);
  color: #ec4899;
}

.mc-raffle-tier-badge.tier-legendary,
.mc-raffle-tier-badge.tier-special {
  border-color: rgba(6, 182, 212, 0.5);
  color: #0891b2;
}

.mc-raffle-tier-badge.tier-rare,
.mc-raffle-tier-badge.tier-style {
  border-color: rgba(234, 179, 8, 0.55);
  color: #ca8a04;
}

.mc-raffle-tier-badge.tier-common,
.mc-raffle-tier-badge.tier-headgear {
  border-color: rgba(24, 160, 88, 0.45);
  color: var(--vp-c-green-1, #18a058);
}

.mc-raffle-sub-tag {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

/* 9 連抽結果網格 */
.mc-raffle-multi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-top: 10px;
}

@media (max-width: 480px) {
  .mc-raffle-multi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.mc-raffle-multi-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  min-width: 0;
}

.mc-raffle-multi-cell.tier-mythic {
  border-color: rgba(236, 72, 153, 0.55);
}

.mc-raffle-multi-cell.tier-legendary {
  border-color: rgba(6, 182, 212, 0.55);
}

.mc-raffle-multi-cell.tier-rare {
  border-color: rgba(234, 179, 8, 0.55);
}

.mc-raffle-multi-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-raffle-multi-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 控制列 */
.mc-sim-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-top: 12px;
}

.mc-sim-actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.mc-bt-tab-btn {
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.mc-bt-tab-btn:hover:not(:disabled) {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-brand-1);
}

.mc-bt-tab-btn.active {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.mc-bt-tab-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mc-sim-primary-btn {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
}

.mc-sim-primary-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2, var(--vp-c-brand-1));
  border-color: var(--vp-c-brand-2, var(--vp-c-brand-1));
  color: #ffffff;
}

.mc-sim-skip-btn {
  font-weight: 600;
}

.mc-sim-skip-btn:not(:disabled) {
  border-color: #e5a93c;
  color: #c68618;
  background: rgba(229, 169, 60, 0.12);
}

.mc-sim-autoloop-stop {
  border-color: #e05a47;
  color: #e05a47;
  background: rgba(224, 90, 71, 0.1);
  font-weight: 600;
}

.mc-sim-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.mc-sim-toggle input {
  margin: 0;
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}

.mc-sim-audio {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.mc-sim-audio-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  color: inherit;
}

.mc-sim-audio-slider {
  width: 76px;
  margin: 0;
  cursor: pointer;
  accent-color: var(--vp-c-brand-1);
}

.mc-sim-audio-value {
  min-width: 36px;
  text-align: right;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}

/* 展開式獎品清單面板 */
.mc-draw-odds-panel {
  width: 100%;
  margin-top: 12px;
  padding: 12px 14px 4px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
}

.mc-draw-odds-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mc-draw-odds-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-draw-odds-close {
  padding: 2px 9px;
  font-size: 12px;
}

/* 累計模擬統計卡片 */
.mc-sim-stats {
  width: 100%;
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-sizing: border-box;
  user-select: text;
}

.mc-sim-stats-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.mc-sim-stats-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-sim-stats-reset {
  padding: 2px 9px;
  font-size: 12px;
}

.mc-sim-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
}

.mc-sim-stats-grid.is-coin-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 480px) {
  .mc-sim-stats-grid.is-coin-grid {
    grid-template-columns: 1fr;
  }
}

.mc-sim-stat-item {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.mc-sim-stat-label {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.mc-sim-stat-value {
  margin-top: 2px;
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.mc-sim-stat-sub {
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

/* 抽到的獎品列表 */
.mc-draw-island-stats {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
}

.mc-draw-island-stats-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.mc-draw-island-stats-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-draw-filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mc-draw-filter-btn {
  padding: 2px 8px;
  font-size: 12px;
}

.mc-draw-island-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 340px;
  overflow-y: auto;
  padding-right: 2px;
}

.mc-draw-island-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.mc-draw-island-icon {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  object-fit: contain;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.mc-draw-island-info {
  flex: 1;
  min-width: 0;
}

.mc-draw-island-name-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mc-draw-island-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.mc-draw-island-size-line {
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.mc-draw-island-metrics {
  text-align: right;
  flex-shrink: 0;
}

.mc-draw-island-count {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.mc-draw-island-pct {
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

.mc-draw-island-theory {
  margin-top: 2px;
  font-size: 11px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.mc-draw-island-empty {
  padding: 14px 10px;
  text-align: center;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  border-radius: 6px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg);
}
</style>
