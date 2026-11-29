<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DocPage from '@/components/DocPage.vue'
import { tutorials } from '@/config/tutorials'
import type { DocModule } from '@/types'

const modules = import.meta.glob<DocModule>('../content/tutorials/*.md', {
  eager: true,
  import: 'default'
})

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const entry = computed(() => tutorials.find((item) => item.slug === slug.value))
const doc = computed(() => modules[`../content/tutorials/${slug.value}.md`])
</script>

<template>
  <DocPage v-if="doc" :doc="doc" eyebrow="服务器教程">
    <div class="tutorial-foot">
      <RouterLink to="/tutorials" class="btn btn--ghost btn--sm">
        <span aria-hidden="true">←</span> 返回教程目录
      </RouterLink>
      <span v-if="entry" class="tutorial-foot__tags">
        <span v-for="tag in entry.tags" :key="tag" class="tag">{{ tag }}</span>
      </span>
    </div>
  </DocPage>

  <div v-else class="missing">
    <div class="container missing__inner">
      <p class="eyebrow">TUTORIAL</p>
      <h1 class="missing__title">这份教程还没有生成</h1>
      <p class="missing__desc">它可能仍在筹备中，或者链接已经失效。</p>
      <RouterLink to="/tutorials" class="btn">返回教程目录</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.tutorial-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 48px;
  padding-top: 22px;
  border-top: 2px solid var(--border);
}

.tutorial-foot__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.missing__inner {
  padding-block: 100px;
  text-align: center;
}

.missing__title {
  margin: 12px 0 0;
  font-size: clamp(24px, 4vw, 34px);
  font-weight: 900;
}

.missing__desc {
  margin: 12px 0 26px;
  color: var(--text-dim);
}
</style>
