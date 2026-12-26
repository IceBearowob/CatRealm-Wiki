<template>
  <details v-if="collapsible">
    <summary>{{ summaryText }}</summary>
    <div class="mc-data-table">
      <table>
        <thead>
          <tr>
            <th>物品</th>
            <th>物品 ID</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in config.items" :key="item.id">
            <td>
              <img :src="withBase(item.icon)" :alt="item.name" class="cr-id-icon" loading="lazy" />
              <strong>{{ item.name }}</strong>
            </td>
            <td><code>{{ item.id }}</code></td>
          </tr>
        </tbody>
      </table>
    </div>
  </details>
  <div v-else class="mc-data-table">
    <table>
      <thead>
        <tr>
          <th>物品</th>
          <th>物品 ID</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in config.items" :key="item.id">
          <td>
            <img :src="withBase(item.icon)" :alt="item.name" class="cr-id-icon" loading="lazy" />
            <strong>{{ item.name }}</strong>
          </td>
          <td><code>{{ item.id }}</code></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { ITEM_CATALOG_CONFIGS, type ItemCatalogKind } from '../data/itemCatalogData'

const props = withDefaults(
  defineProps<{
    kind: ItemCatalogKind
    collapsible?: boolean
    summary?: string
  }>(),
  {
    collapsible: true,
    summary: ''
  }
)

const config = computed(() => ITEM_CATALOG_CONFIGS[props.kind])
const summaryText = computed(
  () => props.summary || `展開查看 ${config.value.items.length} 項物品 ID`
)
</script>

<style scoped>
.cr-id-icon {
  display: inline;
  vertical-align: middle;
  margin-right: 6px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
</style>
