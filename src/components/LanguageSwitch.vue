<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();

const lang = computed({
  get: () => locale.value,
  set: (value) => {
    locale.value = value;
  },
});
</script>

<template>
  <q-btn-toggle v-model="lang" class="mp-seg mp-seg--lang" dense unelevated :ripple="false" :options="[
    { value: 'en-us', label: 'EN' },
    { value: 'ro-ro', label: 'RO' },
  ]">
    <q-tooltip>{{ $t('language.label') }}</q-tooltip>
  </q-btn-toggle>
</template>

<style lang="sass" scoped>
.mp-seg--lang
  :deep(.q-btn)
    font-family: 'JetBrains Mono', 'Courier New', monospace
    font-size: 11px
    font-weight: 600
    min-height: 34px
</style>
