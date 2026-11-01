<script setup>
defineProps({
  size: {
    type: Number,
    default: 34,
  },
});
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img"
    aria-label="Handcraft Software">
    <polygon points="100,8 180,54 180,146 100,192 20,146 20,54" fill="none" stroke="currentColor" stroke-width="9" />
    <polygon points="100,38 154,69 154,131 100,162 46,131 46,69" fill="none" stroke="currentColor" stroke-width="4"
      stroke-dasharray="10 12" opacity="0.45" />
    <text x="100" y="124" text-anchor="middle" font-family="'JetBrains Mono', 'Courier New', monospace" font-weight="700"
      font-size="60" fill="currentColor">{ H }</text>
  </svg>
</template>

<style lang="sass" scoped>
svg
  color: var(--brand-strong)
</style>
