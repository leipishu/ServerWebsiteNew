<script setup lang="ts">
import { footerNav } from '@/config/navigation'
import { site } from '@/config/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__strip" aria-hidden="true" />

    <div class="container footer__inner">
      <div class="footer__brand">
        <div class="footer__logo">
          <img class="footer__icon" src="/server-icon.png" width="44" height="44" alt="" />
          <div>
            <p class="footer__name pixel-text">LEIPISHU</p>
            <p class="footer__cn">雷劈树服务器</p>
          </div>
        </div>
        <p class="footer__tagline">{{ site.tagline }}</p>
        <div class="footer__meta">
          <span class="tag">{{ site.version }}</span>
          <span class="tag">{{ site.loader }}</span>
          <span class="tag">{{ site.statusLabel }}</span>
        </div>
      </div>

      <div class="footer__cols">
        <div v-for="group in footerNav" :key="group.title" class="footer__col">
          <h2 class="footer__title">{{ group.title }}</h2>
          <ul class="footer__list">
            <li v-for="item in group.items" :key="item.label">
              <RouterLink v-if="item.to" :to="item.to">{{ item.label }}</RouterLink>
              <a v-else :href="item.href" target="_blank" rel="noopener noreferrer">
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>Copyright © {{ site.since }}–{{ year }} Leipishu</p>
      <p class="footer__disclaimer">
        本站为玩家自建站点，与 Mojang Studios / Microsoft 无隶属关系；Minecraft 为其注册商标。
      </p>
      <a class="footer__top" href="#top">回到顶部 ↑</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  margin-top: 40px;
  background: var(--bg-elev);
  border-top: 2px solid var(--border);
}

/* 草方块切面：草皮 + 泥土 + 像素缝 */
.footer__strip {
  height: 22px;
  background-color: #7a5230;
  background-image:
    repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.14) 0 2px, transparent 2px 18px),
    linear-gradient(to bottom, #7cc44c 0 34%, #6dbb41 34% 42%, #8a5f38 42% 100%);
}

.footer__inner {
  display: grid;
  grid-template-columns: 1.1fr 1.6fr;
  gap: 48px;
  padding-block: 52px 40px;
}

.footer__logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer__icon {
  display: block;
  width: 44px;
  height: 44px;
  border-radius: 5px;
  box-shadow: 3px 3px 0 var(--shadow-soft);
}

.footer__name {
  margin: 0;
  font-size: 15px;
  letter-spacing: 0.1em;
}

.footer__cn {
  margin: 4px 0 0;
  font-size: 11px;
  letter-spacing: 0.3em;
  color: var(--text-faint);
}

.footer__tagline {
  margin: 18px 0 0;
  max-width: 34ch;
  color: var(--text-dim);
  font-size: 14px;
  line-height: 1.7;
}

.footer__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.footer__cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.footer__title {
  margin: 0 0 14px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__list li + li {
  margin-top: 9px;
}

.footer__list a {
  color: var(--text-dim);
  font-size: 14px;
  text-decoration: none;
  transition: color 0.15s ease;
}

.footer__list a:hover {
  color: var(--grass);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 24px;
  padding-block: 18px 26px;
  border-top: 2px solid var(--border);
  color: var(--text-faint);
  font-size: 12px;
}

.footer__bottom p {
  margin: 0;
}

.footer__disclaimer {
  flex: 1 1 320px;
  opacity: 0.8;
}

.footer__top {
  color: var(--text-dim);
  text-decoration: none;
  font-weight: 700;
}

.footer__top:hover {
  color: var(--grass);
}

@media (max-width: 900px) {
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 36px;
    padding-block: 40px 32px;
  }
  .footer__cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 20px;
  }
}

@media (max-width: 480px) {
  .footer__cols {
    grid-template-columns: 1fr;
  }
}
</style>
