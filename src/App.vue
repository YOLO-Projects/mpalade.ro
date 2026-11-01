<script setup>
import { useQuasar } from 'quasar';

const $q = useQuasar();

// Default to the system theme; honour an explicit user choice.
const saved = localStorage.getItem('mp-theme');
if (saved === 'light') {
  $q.dark.set(false);
} else if (saved === 'dark') {
  $q.dark.set(true);
} else {
  $q.dark.set('auto');
}
</script>

<template>
  <div id="q-app">
    <RouterView />
  </div>
</template>
