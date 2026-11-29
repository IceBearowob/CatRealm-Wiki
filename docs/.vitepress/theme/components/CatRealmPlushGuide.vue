<template>
  <CatRealmFieldGuideGrid
    bg="/textures/gui/field_guide/plush.png"
    :pages="plushPages"
  />
</template>

<script setup lang="ts">
import CatRealmFieldGuideGrid from './CatRealmFieldGuideGrid.vue'
import { plushPages } from '../data/plushData'
</script>
