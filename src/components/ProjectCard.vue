<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  status: {
    type: Object,
    required: true,
  },
  intro: {
    type: String,
    required: true,
  },
  image: String,
  featured: Boolean,
  liveButton: Object,
  sourceButton: {
    type: Object,
    required: true,
  },
  downloadButton: Object,
  tech: {
    type: Array,
    default: () => [],
  },
});

const { t } = useI18n();

const techColors = {
  typescript: '#3178C6',
  nextjs: '#5E7CE2',
  vuejs: '#42B883',
  react: '#61DAFB',
  nodejs: '#3C873A',
  laravel: '#FF2D20',
  php: '#777BB3',
  firebase: '#F2C037',
  quasar: '#00B4FF',
  tailwind: '#38BDF8',
  docker: '#2496ED',
  postgres: '#336791',
  pgvector: '#4C8BF5',
  drizzle: '#A3D147',
  d3: '#F89E31',
  threejs: '#9BA3EB',
  voyage: '#8B5CF6',
  vercel: '#8E9BFF',
  bun: '#D9C08F',
  github: '#8B949E',
  bitbucket: '#2684FF',
};

const dotColor = (tech) => techColors[tech] || '#7A9CC0';

const statusColor = computed(() => {
  const map = { green: '#3FB27F', amber: '#E8A93A', grey: '#7A9CC0' };
  return map[props.status.color] || '#7A9CC0';
});
</script>

<template>
  <article class="mp-card mp-project" :class="featured ? 'mp-project--featured' : ''">
    <div v-if="featured && image" class="mp-project__media">
      <img :src="image" :alt="title" loading="lazy" />
    </div>

    <div class="mp-project__body">
      <header class="row items-center justify-between no-wrap">
        <h3 class="mp-project__title q-ma-none">{{ title }}</h3>
        <span class="mp-status">
          <i class="mp-dot" :style="{ background: statusColor }"></i>
          {{ status.label }}
        </span>
      </header>

      <p class="mp-project__intro">{{ intro }}</p>

      <footer class="column q-mt-auto">
        <div v-if="tech.length" class="row q-gutter-xs">
          <span v-for="item in tech" :key="item" class="mp-chip">
            <i class="mp-dot" :style="{ background: dotColor(item) }"></i>
            {{ item }}
          </span>
        </div>

        <div class="row items-center q-mt-md q-gutter-sm">
          <a v-if="liveButton && liveButton.href" class="mp-action mp-action--primary" :href="liveButton.href"
            target="_blank" rel="noopener noreferrer">
            <q-icon name="launch" size="15px" />
            {{ liveButton.label || t('project.live') }}
          </a>

          <a v-if="sourceButton.href" class="mp-action" :href="sourceButton.href" target="_blank"
            rel="noopener noreferrer">
            <q-icon name="fab fa-github" size="15px" />
            {{ t('project.source') }}
          </a>
          <span v-else class="mp-action mp-action--muted">
            <q-icon name="lock" size="14px" />
            {{ t('project.no-source') }}
          </span>

          <a v-if="downloadButton && downloadButton.href" class="mp-action" :href="downloadButton.href" target="_blank"
            rel="noopener noreferrer">
            <q-icon name="get_app" size="15px" />
            {{ t('project.releases') }}
          </a>
        </div>
      </footer>
    </div>
  </article>
</template>

<style lang="sass" scoped>
.mp-project
  display: flex
  flex-direction: column
  padding: 22px 22px 20px
  height: 100%

.mp-project__title
  font-size: 1.15rem
  font-weight: 700
  letter-spacing: -0.01em
  color: var(--heading)

.mp-project__intro
  margin: 12px 0 16px
  color: var(--text)
  font-size: 0.9rem
  line-height: 1.65
  flex-grow: 1

.mp-project--featured
  flex-direction: row
  padding: 0
  overflow: hidden

  .mp-project__media
    flex: 0 0 40%
    position: relative
    min-height: 260px
    border-right: 1px solid var(--line)

    img
      position: absolute
      inset: 0
      width: 100%
      height: 100%
      object-fit: cover
      object-position: center top

  .mp-project__body
    padding: 28px 30px

@media (max-width: 720px)
  .mp-project--featured
    flex-direction: column

    .mp-project__media
      min-height: 180px
      border-right: none
      border-bottom: 1px solid var(--line)

    .mp-project__body
      padding: 20px
</style>
