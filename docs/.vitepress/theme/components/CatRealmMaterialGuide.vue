<template>
  <CatRealmFieldGuideGrid
    bg="/textures/gui/field_guide/material.png"
    :pages="materialPages"
  />
</template>

<script setup lang="ts">
import CatRealmFieldGuideGrid from './CatRealmFieldGuideGrid.vue'
import { materialPages } from '../data/materialData'
</script>
