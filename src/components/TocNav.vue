<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { TocEntry } from '@/types'

const props = defineProps<{ items: TocEntry[] }>()

const active = ref('')
let frame = 0

function update() {
  if (frame) return
  frame = window.requestAnimationFrame(() => {
    frame = 0
    const offset = 120
    let current = ''
    for (const item of props.items) {
      const el = document.getElementById(item.id)
      if (!el) continue
      if (el.getBoundingClientRect().top <= offset) current = item.id
    }
    active.value = current || props.items[0]?.id || ''
  })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
})
</script>

<template>
  <nav class="toc" aria-label="本页目录">
    <p class="toc__title">本页目录</p>
    <ul class="toc__list">
      <li
        v-for="item in items"
        :key="item.id"
        class="toc__item"
        :class="[`toc__item--h${item.level}`, { 'is-active': active === item.id }]"
      >
        <a :href="`#${item.id}`">{{ item.text }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.toc {
  position: sticky;
  top: calc(var(--header-h) + 28px);
  max-height: calc(100vh - var(--header-h) - 56px);
  overflow-y: auto;
  padding-left: 16px;
  border-left: 2px solid var(--border);
}

.toc__title {
  margin: 0 0 12px;
  font-family: var(--font-pixel);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.toc__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.toc__item {
  margin: 0;
}

.toc__item a {
  display: block;
  padding: 5px 0 5px 10px;
  margin-left: -18px;
  border-left: 2px solid transparent;
  color: var(--text-dim);
  font-size: 13px;
  line-height: 1.5;
  text-decoration: none;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.toc__item a:hover {
  color: var(--text);
}

.toc__item--h3 a {
  padding-left: 22px;
  font-size: 12.5px;
  color: var(--text-faint);
}

.toc__item.is-active a {
  border-left-color: var(--grass);
  color: var(--grass);
}
</style>
