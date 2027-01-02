import { computed, ref, type ComputedRef } from 'vue'

/**
 * 圖鑑燈箱共用選取與上下筆切換狀態
 */
export function useCatalogModal(keys: ComputedRef<readonly string[]>) {
  const selectedKey = ref<string | null>(null)

  const selectedIndex = computed(() => {
    if (!selectedKey.value) return -1
    return keys.value.indexOf(selectedKey.value)
  })

  function openModalByKey(key: string) {
    selectedKey.value = key
  }

  function closeModal() {
    selectedKey.value = null
  }

  function stepModal(delta: number) {
    const list = keys.value
    if (list.length <= 1 || selectedIndex.value < 0) return
    const nextIdx = (selectedIndex.value + delta + list.length) % list.length
    selectedKey.value = list[nextIdx]
  }

  return {
    selectedKey,
    selectedIndex,
    openModalByKey,
    closeModal,
    stepModal
  }
}
