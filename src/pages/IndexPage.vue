<template>
  <div>
    {{ t('modules.hello') }}
  </div>
</template>

<script setup lang="ts">
import {useI18n} from "vue-i18n";

const { t } = useI18n()
</script>

<style lang="scss"></style>
