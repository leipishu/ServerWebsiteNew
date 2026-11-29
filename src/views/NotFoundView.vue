<script setup lang="ts">
import { mainNav } from '@/config/navigation'
</script>

<template>
  <div class="nf">
    <div class="container nf__inner">
      <p class="eyebrow">ERROR 404</p>
      <h1 class="nf__code pixel-text">404</h1>
      <h2 class="nf__title">这个区块还没有生成</h2>
      <p class="nf__desc">页面可能已被移动，或者链接本身有误。可以回到首页，或从下面的入口重新进入。</p>

      <div class="nf__actions">
        <RouterLink to="/" class="btn">返回首页</RouterLink>
        <RouterLink to="/tutorials" class="btn btn--stone">查看教程</RouterLink>
      </div>

      <ul class="nf__links">
        <li v-for="item in mainNav.filter((i) => i.to && i.to !== '/')" :key="item.label">
          <RouterLink :to="item.to ?? '/'">{{ item.label }}</RouterLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.nf {
  flex: 1;
  display: grid;
  place-items: center;
}

.nf__inner {
  padding-block: 80px 96px;
  text-align: center;
}

.nf__code {
  margin: 16px 0 0;
  font-size: clamp(64px, 14vw, 132px);
  line-height: 1;
  color: color-mix(in srgb, var(--grass) 26%, transparent);
  text-shadow: 6px 6px 0 var(--shadow-soft);
}

.nf__title {
  margin: 8px 0 0;
  font-size: clamp(22px, 3.4vw, 30px);
  font-weight: 900;
}

.nf__desc {
  margin: 14px auto 0;
  max-width: 44ch;
  color: var(--text-dim);
  font-size: 14.5px;
}

.nf__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 30px;
}

.nf__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 22px;
  margin: 40px 0 0;
  padding: 22px 0 0;
  border-top: 2px solid var(--border);
  list-style: none;
}

.nf__links a {
  color: var(--text-faint);
  font-size: 13px;
  text-decoration: none;
}

.nf__links a:hover {
  color: var(--grass);
}
</style>
