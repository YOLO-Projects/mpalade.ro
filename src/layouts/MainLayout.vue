<script setup>
import BrandLogo from 'components/BrandLogo.vue';
import LanguageSwitch from 'components/LanguageSwitch.vue';
import ThemeToggle from 'components/ThemeToggle.vue';
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="mp-header">
      <q-toolbar class="mp-container row items-center justify-between q-py-sm">
        <router-link to="/" class="mp-brand row items-center no-wrap" :aria-label="$t('aria.home')">
          <BrandLogo :size="30" />
          <span v-if="!$q.screen.xs" class="mp-brand-name text-weight-bold">Marius Palade</span>
        </router-link>

        <div class="mp-controls row items-center">
          <div class="row items-center">
            <ThemeToggle />
            <LanguageSwitch />
          </div>

          <div class="mp-seg mp-socials row items-center" style="padding: 4px 6px">
            <a class="mp-icon-btn" href="https://www.linkedin.com/in/marius-palade/" target="_blank"
              rel="noopener noreferrer" :aria-label="$t('tooltip.linkedin')" :title="$t('tooltip.linkedin')">
              <q-icon name="fab fa-linkedin-in" size="15px" />
            </a>
            <a class="mp-icon-btn" href="https://github.com/yoyosan" target="_blank" rel="noopener noreferrer"
              :aria-label="$t('tooltip.github')" :title="$t('tooltip.github')">
              <q-icon name="fab fa-github" size="15px" />
            </a>
            <a class="mp-icon-btn" href="/cv/cv2026.pdf" target="_blank" rel="noopener noreferrer"
              :aria-label="$t('tooltip.cv')" :title="$t('tooltip.cv')">
              <q-icon name="fas fa-file-pdf" size="14px" />
            </a>
          </div>
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style lang="sass" scoped>
.mp-brand
  gap: 10px

.mp-brand-name
  color: var(--heading)
  font-size: 1.05rem
  letter-spacing: -0.01em

.mp-controls
  gap: 14px

.mp-controls > div:first-child
  gap: 8px

.mp-socials
  gap: 8px

:deep(.q-toolbar)
  padding-left: 0 !important
  padding-right: 0 !important
  flex-wrap: wrap
  row-gap: 10px

@media (max-width: 419px)
  :deep(.q-toolbar)
    padding-top: 8px
    padding-bottom: 8px

  .mp-controls
    width: 100%
    justify-content: space-between
    gap: 8px

  .mp-icon-btn
    width: 30px
    height: 30px

  :deep(.mp-seg .q-btn)
    min-height: 30px !important
    padding: 2px 6px

  :deep(.mp-seg .q-icon)
    font-size: 18px

  :deep(.mp-seg--lang .q-btn)
    font-size: 10px
</style>
