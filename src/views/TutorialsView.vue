<script setup lang="ts">
import DocPage from '@/components/DocPage.vue'
import intro from '@/content/tutorials/index.md'
import { tutorials } from '@/config/tutorials'
</script>

<template>
  <DocPage :doc="intro" eyebrow="服务器文档 · 教程">
    <div class="tutorials">
      <template v-for="(item, index) in tutorials" :key="item.slug">
        <RouterLink
          v-if="item.ready"
          :to="`/tutorials/${item.slug}`"
          class="tutorial card card--interactive"
        >
          <span class="tutorial__index pixel-text">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="tutorial__title">{{ item.title }}</h3>
          <p class="tutorial__summary">{{ item.summary }}</p>
          <span class="tutorial__meta">
            <span class="tag">{{ item.date }}</span>
            <span v-for="tag in item.tags" :key="tag" class="tag tag--ghost">{{ tag }}</span>
          </span>
          <span class="tutorial__more">阅读教程 <span aria-hidden="true">→</span></span>
        </RouterLink>

        <div v-else class="tutorial tutorial--soon">
          <span class="tutorial__index pixel-text">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="tutorial__title">{{ item.title }}</h3>
          <p class="tutorial__summary">{{ item.summary }}</p>
          <span class="tutorial__meta">
            <span class="tag">{{ item.date }}</span>
            <span v-for="tag in item.tags" :key="tag" class="tag tag--ghost">{{ tag }}</span>
          </span>
          <span class="tutorial__more tutorial__more--soon">尚未撰写</span>
        </div>
      </template>
    </div>
  </DocPage>
</template>

<style scoped>
.tutorials {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 8px;
}

.tutorial {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px;
  color: var(--text);
  text-decoration: none;
}

.tutorial--soon {
  border-style: dashed;
  box-shadow: none;
  background: color-mix(in srgb, var(--surface) 60%, transparent);
  opacity: 0.72;
  cursor: default;
}

.tutorial__index {
  font-size: 12px;
  color: var(--text-faint);
  opacity: 0.85;
}

.tutorial__title {
  margin: 0;
  font-size: 17px;
  font-weight: 900;
}

.tutorial__summary {
  margin: 0;
  flex: 1;
  color: var(--text-dim);
  font-size: 13.5px;
  line-height: 1.72;
}

.tutorial__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag--ghost {
  background: transparent;
  color: var(--text-faint);
}

.tutorial__more {
  margin-top: 4px;
  color: var(--grass);
  font-size: 12.5px;
  font-weight: 800;
}

.tutorial__more--soon {
  color: var(--text-faint);
}

@media (max-width: 720px) {
  .tutorials {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
