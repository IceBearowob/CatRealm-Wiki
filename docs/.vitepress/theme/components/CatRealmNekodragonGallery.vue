<template>
  <div class="cr-neko-gallery">
    <div class="cr-neko-tabs" role="tablist" aria-label="貓龍型態切換">
      <button
        v-for="tab in FORM_TABS"
        :key="tab.key"
        type="button"
        role="tab"
        class="cr-neko-tab"
        :class="{ 'is-active': activeForm === tab.key }"
        :aria-selected="activeForm === tab.key"
        @click="activeForm = tab.key"
      >
        <span class="cr-neko-tab-title">{{ tab.label }}</span>
        <span class="cr-neko-tab-sub">{{ tab.sub }}</span>
      </button>
    </div>

    <div class="cr-neko-grid">
      <figure
        v-for="dragon in DRAGONS"
        :key="dragon.key"
        class="cr-neko-card"
        :class="{ 'is-rare': dragon.rare }"
      >
        <span class="cr-neko-rate" :class="{ 'is-rare': dragon.rare }">{{ dragon.rate }}</span>
        <div class="cr-neko-img-wrap">
          <img
            :src="withBase(dragon.images[activeForm])"
            :alt="`${dragon.name}（${activeTabLabel}）`"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption class="cr-neko-title">
          <img
            :src="withBase(dragon.elementIcon)"
            :alt="dragon.element"
            class="cr-neko-elem-icon"
          />
          <span>{{ dragon.name }}</span>
        </figcaption>
        <span class="cr-neko-skills">{{ dragon.skills }}</span>
      </figure>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type NekodragonForm = 'cat' | 'girl' | 'dragon'

interface FormTab {
  key: NekodragonForm
  label: string
  sub: string
}

interface NekodragonEntry {
  key: string
  name: string
  element: string
  rate: string
  rare?: boolean
  skills: string
  elementIcon: string
  images: Record<NekodragonForm, string>
}

const FORM_TABS: readonly FormTab[] = [
  { key: 'cat', label: '小貓龍', sub: '迷你幼態・0 份' },
  { key: 'girl', label: '龍女', sub: '類人型・20 份' },
  { key: 'dragon', label: '龍態', sub: '可騎乘戰鬥・40 份' }
]

const DRAGONS: readonly NekodragonEntry[] = [
  {
    key: 'fire',
    name: '火焰龍',
    element: '火焰',
    rate: '19%',
    skills: '火焰槍式吐息・焚天火環',
    elementIcon: '/textures/image/magic_system/element/fire.png',
    images: {
      cat: '/images/creatures/nekodragon_cat_fire.png',
      girl: '/images/creatures/nekodragon_girl_fire.png',
      dragon: '/images/creatures/nekodragon_dragon_fire.png'
    }
  },
  {
    key: 'ice',
    name: '冰凍龍',
    element: '冰凍',
    rate: '19%',
    skills: '寒氣吐息・永凍領域',
    elementIcon: '/textures/image/magic_system/element/ice.png',
    images: {
      cat: '/images/creatures/nekodragon_cat_ice.png',
      girl: '/images/creatures/nekodragon_girl_ice.png',
      dragon: '/images/creatures/nekodragon_dragon_ice.png'
    }
  },
  {
    key: 'storm',
    name: '風暴龍',
    element: '風暴',
    rate: '19%',
    skills: '風刃・颶風之眼',
    elementIcon: '/textures/image/magic_system/element/storm.png',
    images: {
      cat: '/images/creatures/nekodragon_cat_storm.png',
      girl: '/images/creatures/nekodragon_girl_storm.png',
      dragon: '/images/creatures/nekodragon_dragon_storm.png'
    }
  },
  {
    key: 'thunder',
    name: '雷暴龍',
    element: '雷暴',
    rate: '19%',
    skills: '落雷・萬雷天降',
    elementIcon: '/textures/image/magic_system/element/thunder.png',
    images: {
      cat: '/images/creatures/nekodragon_cat_thunder.png',
      girl: '/images/creatures/nekodragon_girl_thunder.png',
      dragon: '/images/creatures/nekodragon_dragon_thunder.png'
    }
  },
  {
    key: 'earth',
    name: '土石龍',
    element: '土石',
    rate: '19%',
    skills: '隕石・隕石雨',
    elementIcon: '/textures/image/magic_system/element/earth.png',
    images: {
      cat: '/images/creatures/nekodragon_cat_earth.png',
      girl: '/images/creatures/nekodragon_girl_earth.png',
      dragon: '/images/creatures/nekodragon_dragon_earth.png'
    }
  },
  {
    key: 'void',
    name: '虛空龍',
    element: '虛空',
    rate: '5%',
    rare: true,
    skills: '虛空能量球・虛空黑洞',
    elementIcon: '/textures/image/magic_system/element/void.png',
    images: {
      cat: '/images/creatures/nekodragon_cat_void.png',
      girl: '/images/creatures/nekodragon_girl_void.png',
      dragon: '/images/creatures/nekodragon_dragon_void.png'
    }
  }
]

const activeForm = ref<NekodragonForm>('cat')

const activeTabLabel = computed(
  () => FORM_TABS.find((t) => t.key === activeForm.value)?.label ?? '小貓龍'
)
</script>

<style scoped>
.cr-neko-gallery {
  margin: 14px 0 20px;
}

.cr-neko-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.cr-neko-tab {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.cr-neko-tab:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.cr-neko-tab.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.cr-neko-tab-title {
  font-weight: 600;
}

.cr-neko-tab-sub {
  font-size: 0.78rem;
  opacity: 0.85;
}

.cr-neko-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.cr-neko-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 14px 12px 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cr-neko-card.is-rare {
  border-color: rgba(168, 85, 247, 0.45);
}

.cr-neko-rate {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.cr-neko-rate.is-rare {
  color: #a855f7;
  border-color: rgba(168, 85, 247, 0.45);
}

.dark .cr-neko-rate.is-rare {
  color: #c084fc;
}

.cr-neko-img-wrap {
  width: 100%;
  height: 168px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cr-neko-img-wrap img {
  width: auto;
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  display: block;
}

.cr-neko-title {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.94rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cr-neko-elem-icon {
  width: 18px;
  height: 18px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.cr-neko-skills {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  text-align: center;
  line-height: 1.35;
}

@media (max-width: 640px) {
  .cr-neko-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .cr-neko-img-wrap {
    height: 136px;
  }
}
</style>
