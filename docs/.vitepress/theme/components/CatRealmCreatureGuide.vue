<template>
  <CatRealmFieldGuideGrid
    bg="/textures/gui/field_guide/creature.png"
    :pages="creaturePages"
  />
</template>

<script setup lang="ts">
import CatRealmFieldGuideGrid from './CatRealmFieldGuideGrid.vue'
import { creaturePages } from '../data/creatureData'
</script>
