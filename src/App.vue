<template>
  <AppHeader v-if="!legacyLayout" />
  <router-view />
  <AppFooter v-if="!legacyLayout" />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppFooter from './components/layout/AppFooter.vue'
import AppHeader from './components/layout/AppHeader.vue'

const route = useRoute()
const legacyLayout = computed(() => route.meta.legacyLayout)
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
}
</style>
