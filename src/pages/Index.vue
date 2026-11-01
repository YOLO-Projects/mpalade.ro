<script setup>
import BrandLogo from 'components/BrandLogo.vue';
import ProjectCard from 'components/ProjectCard.vue';
import { useMeta } from 'quasar';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

useMeta(() => ({
  title: t('meta.title'),
  meta: {
    description: { name: 'description', content: t('meta.description') },
    keywords: {
      name: 'keywords',
      content:
        'marius palade, full-stack, contractor, typescript, ai, rag, llm, vue.js, react, react native, laravel, node.js, postgres, docker, remote',
    },
    equiv: { 'http-equiv': 'Content-Type', content: 'text/html; charset=UTF-8' },
  },
  noscript: {
    default: t('meta.noscript'),
  },
}));

const year = computed(() => new Date().getFullYear());
</script>

<template>
  <q-page class="mp-page">
    <!-- ── Hero ─────────────────────────────────────────────── -->
    <section class="mp-container mp-hero row items-center q-pt-xl q-pb-lg">
      <div class="col-12 col-md-7 column">
        <div class="mp-eyebrow q-mb-md">{{ $t('about.eyebrow') }}</div>
        <h1 class="mp-hero__name q-ma-none">{{ $t('about.name') }}</h1>
        <i18n-t keypath="about.title" tag="div" class="mp-hero__title">
          <span class="mp-accent">AI</span>
        </i18n-t>
        <div class="mp-hero__techline mp-mono q-mt-md">{{ $t('about.techline') }}</div>
        <div class="mp-hero__pill mp-mono q-mt-lg">{{ $t('about.pill') }}</div>
        <p class="mp-hero__intro q-mt-lg q-mb-none">
          {{ $t('about.greet') }} {{ $t('about.speciality') }}
        </p>
        <div class="mp-hero__cta row items-center q-mt-lg">
          <a class="mp-action mp-action--primary" href="mailto:contact@handcraftsoftware.ro">
            <q-icon name="mail" size="16px" />
            {{ $t('about.contact-cta') }}
          </a>
          <a class="mp-hero__mail mp-mono" href="mailto:contact@handcraftsoftware.ro">contact@handcraftsoftware.ro</a>
        </div>
      </div>

      <div class="col column items-center justify-center">
        <div class="mp-hero__portrait">
          <BrandLogo class="mp-hero__emblem" :size="360" />
          <img class="mp-hero__photo" src="marius-avatar.jpg" :alt="$t('about.name')" />
        </div>
      </div>
    </section>

    <!-- ── Projects ─────────────────────────────────────────── -->
    <section class="mp-container q-pt-lg q-pb-xl">
      <div class="mp-rule q-mb-lg"></div>

      <header class="q-mb-lg">
        <h2 class="mp-h2 q-ma-none"><span class="mp-mono mp-accent">//</span> {{ $t('projects.title') }}</h2>
        <p class="mp-lead q-ma-none q-mt-sm">{{ $t('about.projects') }}</p>
      </header>

      <div class="column q-gutter-y-md q-mb-md">
        <ProjectCard featured image="projects/rag-mdn.png" :title="$t('rag-mdn.title')"
          :status="{ label: $t('rag-mdn.status'), color: 'green' }" :intro="$t('rag-mdn.intro')"
          :liveButton="{ href: 'https://rag-for-mdn-reference.vercel.app' }"
          :sourceButton="{ href: 'https://github.com/yoyosan/rag-for-mdn-reference' }"
          :tech="['typescript', 'nextjs', 'pgvector', 'drizzle', 'voyage', 'vercel']" />

        <ProjectCard featured image="projects/electroplating.png" :title="$t('electro.title')"
          :status="{ label: $t('electro.status'), color: 'green' }" :intro="$t('electro.intro')"
          :liveButton="{ href: 'https://electroplating-monitor.vercel.app/' }"
          :sourceButton="{ href: 'https://github.com/yoyosan/crewharbor-test-25Jun' }"
          :tech="['vuejs', 'typescript', 'd3', 'threejs', 'drizzle', 'postgres']" />
      </div>

      <div class="mp-grid">
        <ProjectCard :title="$t('vue3-forum.title')" :status="{ label: $t('vue3-forum.status'), color: 'green' }"
          :intro="$t('vue3-forum.intro')" :liveButton="{ href: 'https://v3forum.mpalade.ro' }"
          :sourceButton="{ href: 'https://github.com/training-yoyosan/vue3-forum' }" :tech="['vuejs', 'firebase']" />

        <ProjectCard :title="$t('lifebuff.title')" :status="{ label: $t('lifebuff.status'), color: 'green' }"
          :intro="$t('lifebuff.intro')" :liveButton="{ href: 'https://lifebuff.ro' }" :sourceButton="{ href: null }"
          :tech="['vuejs', 'quasar', 'laravel']" />

        <ProjectCard :title="$t('replic.title')" :status="{ label: $t('replic.status'), color: 'green' }"
          :intro="$t('replic.intro')" :liveButton="{ href: 'https://replicro.surge.sh' }"
          :sourceButton="{ href: null }" :tech="['vuejs', 'quasar', 'laravel']" />

        <ProjectCard :title="$t('todo.title')" :status="{ label: $t('todo.status'), color: 'green' }"
          :intro="$t('todo.intro')" :liveButton="{ href: 'https://todo.mpalade.ro' }"
          :sourceButton="{ href: 'https://github.com/training-yoyosan/awesome-todo' }"
          :downloadButton="{ href: 'https://github.com/training-yoyosan/awesome-todo/releases' }"
          :tech="['vuejs', 'quasar', 'firebase']" />

        <ProjectCard :title="$t('thepit.title')" :status="{ label: $t('thepit.status'), color: 'green' }"
          :intro="$t('thepit.intro')" :liveButton="{ href: 'https://thepit.ro' }" :sourceButton="{ href: null }"
          :tech="['laravel', 'php']" />

        <ProjectCard :title="$t('ql-example.title')" :status="{ label: $t('ql-example.status'), color: 'green' }"
          :intro="$t('ql-example.intro')" :liveButton="{ href: 'http://frex.mpalade.ro' }"
          :sourceButton="{ href: 'https://github.com/training-yoyosan?q=spa&type=&language=' }"
          :tech="['vuejs', 'quasar', 'laravel']" />
      </div>
    </section>

    <!-- ── Footer ───────────────────────────────────────────── -->
    <footer class="mp-footer">
      <div class="mp-container row items-center justify-between wrap q-py-lg q-gutter-y-sm">
        <div>© {{ year }} Marius Palade · Handcraft Software</div>
        <div class="row items-center q-gutter-x-md">
          <a href="https://quasar.dev" target="_blank" rel="noopener noreferrer">{{ $t('footer.made') }}</a>
          <span>·</span>
          <a href="https://github.com/YOLO-Projects/mpalade.ro" target="_blank" rel="noopener noreferrer">{{
            $t('footer.fork') }}</a>
        </div>
      </div>
    </footer>
  </q-page>
</template>

<style lang="sass" scoped>
.mp-hero
  gap: 48px

.mp-hero__name
  font-size: clamp(2.2rem, 4.6vw, 2.9rem)
  font-weight: 800
  letter-spacing: -0.02em
  line-height: 1.08
  color: var(--heading)

.mp-hero__title
  font-size: clamp(1.2rem, 2.4vw, 1.55rem)
  font-weight: 700
  letter-spacing: -0.01em
  color: var(--heading)
  margin-top: 8px

.mp-hero__techline
  color: var(--muted)
  font-size: 0.92rem

.mp-hero__pill
  width: fit-content
  padding: 6px 14px
  border: 1px solid rgba(232, 169, 58, 0.45)
  border-radius: 999px
  color: var(--brand)
  font-size: 12px
  font-weight: 600
  letter-spacing: 0.06em

.mp-hero__intro
  color: var(--text)
  font-size: 1rem
  line-height: 1.75
  max-width: 54ch

.mp-hero__mail
  color: var(--muted)
  font-size: 13px

  &:hover
    color: var(--brand)

.mp-hero__cta
  gap: 24px
  flex-wrap: wrap

.mp-hero__portrait
  position: relative

.mp-hero__emblem
  position: absolute
  top: -46px
  right: -58px
  opacity: 0.12
  pointer-events: none

  :deep(svg)
    color: var(--brand-strong)

@media (max-width: 1023px)
  .mp-hero__emblem
    top: -26px
    right: -18px
    width: 200px
    height: 200px

.mp-hero__photo
  position: relative
  display: block
  width: min(380px, 82vw)
  border-radius: 22px
  border: 1px solid var(--line)
  box-shadow: var(--shadow)

.mp-rule
  height: 1px
  background: var(--brand-strong)
  opacity: 0.38

.mp-h2
  font-size: 1.55rem
  font-weight: 800
  letter-spacing: -0.01em
  color: var(--heading)

.mp-lead
  color: var(--muted)
  font-size: 0.95rem

.mp-grid
  display: grid
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr))
  gap: 20px
</style>
