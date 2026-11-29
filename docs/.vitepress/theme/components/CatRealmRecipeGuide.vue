<template>
  <CatRealmFieldGuideGrid
    bg="/textures/gui/field_guide/recipe.png"
    :pages="recipePages"
  />
</template>

<script setup lang="ts">
import CatRealmFieldGuideGrid from './CatRealmFieldGuideGrid.vue'
import { recipePages } from '../data/recipeData'
</script>
