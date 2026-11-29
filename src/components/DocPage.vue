<script setup lang="ts">
import { computed } from 'vue'
import type { DocModule } from '@/types'
import MarkdownView from './MarkdownView.vue'
import TocNav from './TocNav.vue'

const props = withDefaults(
  defineProps<{
    doc: DocModule
    eyebrow?: string
  }>(),
  { eyebrow: '服务器文档' }
)

function formatDate(value: unknown): string {
  if (!value) return ''
  if (value instanceof Date) {
    const y = value.getFullYear()
    const m = String(value.getMonth() + 1).padStart(2, '0')
    const d = String(value.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
  const text = String(value)
  return /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : text
}

const title = computed(() => String(props.doc.frontmatter.title ?? ''))
const subtitle = computed(() => (props.doc.frontmatter.subtitle as string | undefined) ?? '')
const date = computed(() => formatDate(props.doc.frontmatter.date))
const toc = computed(() => props.doc.toc)

const readingTime = computed(() => {
  const text = props.doc.html.replace(/<[^>]*>/g, '')
  return Math.max(1, Math.round(text.length / 420))
})
</script>

<template>
  <div class="doc">
    <header class="doc-hero">
      <div class="doc-hero__grid" aria-hidden="true" />
      <div class="container-wide doc-hero__inner">
        <p class="eyebrow">{{ eyebrow }}</p>
        <h1 class="doc-hero__title">{{ title }}</h1>
        <p v-if="subtitle" class="doc-hero__sub">{{ subtitle }}</p>
        <div class="doc-hero__meta">
          <span v-if="date" class="tag">更新 {{ date }}</span>
          <span class="tag">约 {{ readingTime }} 分钟</span>
        </div>
      </div>
    </header>

    <div class="container doc__inner">
      <article class="doc__main">
        <MarkdownView :doc="doc" />
        <slot />
      </article>

      <aside v-if="toc.length" class="doc__aside">
        <TocNav :items="toc" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.doc-hero {
  position: relative;
  overflow: hidden;
  padding: 60px 0 44px;
  border-bottom: 2px solid var(--border);
  background: var(--bg-elev);
}

.doc-hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: linear-gradient(to right, #000 0%, transparent 65%);
  pointer-events: none;
}

.doc-hero__inner {
  position: relative;
}

.doc-hero__title {
  margin: 14px 0 0;
  max-width: 20ch;
  font-size: clamp(34px, 5.2vw, 62px);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.doc-hero__sub {
  margin: 18px 0 0;
  max-width: 52ch;
  color: var(--text-dim);
  font-size: 15.5px;
  line-height: 1.8;
}

.doc-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.doc__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 216px;
  gap: 64px;
  padding-block: 52px 104px;
}

.doc__aside {
  min-width: 0;
}

@media (max-width: 1000px) {
  .doc-hero {
    padding: 44px 0 34px;
  }
  .doc__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding-block: 36px 72px;
  }
  .doc__aside {
    display: none;
  }
}
</style>
