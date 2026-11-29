<template>
  <CatRealmFieldGuideGrid
    bg="/textures/gui/field_guide/accessory.png"
    :pages="accessoryPages"
  />
</template>

<script setup lang="ts">
import CatRealmFieldGuideGrid from './CatRealmFieldGuideGrid.vue'
import { accessoryPages } from '../data/accessoryData'
</script>
