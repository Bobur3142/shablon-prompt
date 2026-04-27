<template>
  <q-layout view="lHh Lpr lff">
    <q-header>
      <q-toolbar>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawer"
      show-if-above
      :width="288"
      :mini-width="80"
      :breakpoint="400"
    >
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const drawer = ref(false)
</script>

<style lang="scss">
</style>
