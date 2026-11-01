<script setup>
import { useQuasar } from 'quasar';
import { ref, watch } from 'vue';

const $q = useQuasar();
const mode = ref(localStorage.getItem('mp-theme') || 'auto');

watch(mode, (value) => {
  localStorage.setItem('mp-theme', value);
  $q.dark.set(value === 'auto' ? 'auto' : value === 'dark');
});
</script>

<template>
  <q-btn-toggle v-model="mode" class="mp-seg" dense unelevated :ripple="false" :options="[
    { value: 'auto', icon: 'brightness_auto' },
    { value: 'light', icon: 'wb_sunny' },
    { value: 'dark', icon: 'brightness_2' },
  ]">
    <q-tooltip>{{ $t('theme.auto') }} / {{ $t('theme.light') }} / {{ $t('theme.dark') }}</q-tooltip>
  </q-btn-toggle>
</template>
