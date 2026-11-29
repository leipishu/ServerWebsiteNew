<script setup lang="ts">
import { computed, ref } from 'vue'
import BlockIcon from '@/components/BlockIcon.vue'
import CopyField from '@/components/CopyField.vue'
import { homeFeatures, homeStats, marqueeItems, type HomeFeature } from '@/config/home'
import { mainNav } from '@/config/navigation'
import { site } from '@/config/site'

const docLinks = mainNav.filter((item) => item.to && item.to !== '/')
const copied = ref('')
const marquee = computed(() => [...marqueeItems, ...marqueeItems])

const pad = (value: number) => String(value).padStart(2, '0')

function linkProps(feature: HomeFeature) {
  return feature.href
    ? { is: 'a', href: feature.href, target: '_blank', rel: 'noopener noreferrer' }
    : { is: 'router-link', to: feature.to ?? '/' }
}

async function copyValue(value: string, key: string) {
  try {
    await navigator.clipboard.writeText(value)
    copied.value = key
  } catch {
    copied.value = ''
  }
  window.setTimeout(() => {
    if (copied.value === key) copied.value = ''
  }, 1800)
}
</script>

<template>
  <div class="home">
    <!-- ================= HERO ================= -->
    <section class="hero">
      <div class="hero__ghost pixel-text" aria-hidden="true">SMP</div>
      <div class="hero__glow" aria-hidden="true" />

      <div class="container-wide hero__inner">
        <div class="hero__copy">
          <p class="eyebrow">{{ site.edition }} · {{ site.version }} · {{ site.loader }}</p>

          <h1 class="hero__title">
            <img
              class="hero__logo"
              src="/lpsmp-logo.png"
              width="1013"
              height="293"
              alt="LPSMP · Leipishu SMP 服务器"
            />
          </h1>

          <p class="hero__desc">
            {{ site.tagline }}<br />
            准则、公告、备案、教程与机器资料，都在这里。
          </p>

          <div class="hero__status">
            <span class="lamp" aria-hidden="true" />
            <strong>{{ site.statusLabel }}</strong>
            <span class="hero__status-note">{{ site.statusNote }}</span>
          </div>

          <div class="hero__actions">
            <RouterLink to="/rules" class="btn btn--lg">阅读服务器准则</RouterLink>
            <RouterLink to="/notices" class="btn btn--stone btn--lg">
              查看最新公告<span class="btn__arrow" aria-hidden="true">→</span>
            </RouterLink>
          </div>

          <div class="hero__ip">
            <CopyField :value="site.address" label="服务器地址" />
            <span class="hero__ip-alt">备用 {{ site.addressAlt }}</span>
          </div>
        </div>

        <div class="hero__visual">
          <figure class="shot">
            <img
              src="/gallery/world-03.webp"
              width="1100"
              height="642"
              alt="服务器内的夜间建筑群"
            />
          </figure>

          <div class="shot__badge">
            <img class="shot__badge-icon" src="/server-icon.png" width="40" height="40" alt="" />
            <div>
              <p class="shot__badge-title">Leipishu SMP</p>
              <p class="shot__badge-sub">{{ site.version }} · {{ site.loader }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= 跑马灯 ================= -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <span v-for="(item, index) in marquee" :key="index" class="marquee__item">
          <span class="marquee__sep" />
          {{ item }}
        </span>
      </div>
    </div>

    <!-- ================= 数据带 ================= -->
    <section class="stats-band">
      <div class="container-wide stats">
        <div v-for="stat in homeStats" :key="stat.label" class="stat">
          <p class="stat__label">{{ stat.label }}</p>
          <button
            v-if="stat.copy"
            type="button"
            class="stat__value stat__value--action"
            :title="`点击复制：${stat.value}`"
            @click="copyValue(stat.value, stat.label)"
          >
            {{ stat.value }}
            <span class="stat__copy">{{ copied === stat.label ? '已复制' : '复制' }}</span>
          </button>
          <p v-else class="stat__value" :class="{ 'is-numeric': stat.numeric }">{{ stat.value }}</p>
          <p v-if="stat.note" class="stat__note">{{ stat.note }}</p>
        </div>
      </div>
    </section>

    <!-- ================= BENTO ================= -->
    <section class="section">
      <div class="container-wide">
        <header class="section__head section__head--wide">
          <div>
            <p class="eyebrow">SERVER HUB</p>
            <h2 class="section__title">服务器速览</h2>
          </div>
          <p class="section__desc">
            从公约到机器，从图片集到连接排查——常用入口都在这里。
          </p>
        </header>

        <div class="bento">
          <component
            :is="feature.href ? 'a' : 'router-link'"
            v-for="(feature, index) in homeFeatures"
            :key="feature.title"
            v-bind="linkProps(feature)"
            v-reveal="index * 60"
            class="bento__card"
            :class="[`bento__card--${feature.span}`, { 'bento__card--image': feature.image }]"
          >
            <img
              v-if="feature.image"
              class="bento__bg"
              :src="feature.image.src"
              :alt="feature.image.alt"
              loading="lazy"
            />
            <span class="bento__head">
              <BlockIcon :variant="feature.block" :size="feature.span === 'sm' ? 30 : 36" />
              <span v-if="feature.tag" class="tag">{{ feature.tag }}</span>
            </span>
            <h3 class="bento__title">{{ feature.title }}</h3>
            <p class="bento__desc">{{ feature.desc }}</p>
            <span class="bento__more">
              {{ feature.href ? '前往' : '查看' }}<span aria-hidden="true">→</span>
            </span>
          </component>
        </div>
      </div>
    </section>

    <!-- ================= 文档索引 ================= -->
    <section class="section section--elev">
      <div class="container-wide">
        <header class="section__head section__head--wide">
          <div>
            <p class="eyebrow">DOCUMENTS</p>
            <h2 class="section__title">文档速查</h2>
          </div>
          <p class="section__desc">
            准则、公告、教程、排错与机器资料，按主题整理，随时可查。
          </p>
        </header>

        <div class="doc-rows">
          <RouterLink
            v-for="(item, index) in docLinks"
            :key="item.label"
            v-reveal="index * 40"
            :to="item.to ?? '/'"
            class="doc-row"
          >
            <span class="doc-row__num pixel-text">{{ pad(index + 1) }}</span>
            <span class="doc-row__main">
              <span class="doc-row__title">{{ item.label }}</span>
              <span class="doc-row__desc">{{ item.desc }}</span>
            </span>
            <span class="doc-row__go">阅读<span aria-hidden="true">→</span></span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================= 收束 ================= -->
    <section class="closing">
      <div class="closing__grid" aria-hidden="true" />
      <div class="container closing__inner">
        <p class="eyebrow">THE WORLD</p>
        <h2 class="closing__title">
          这个世界<br />
          还在等你回来
        </h2>
        <p class="closing__desc">
          服务器暂停运行，但存档一直在。<br />
          想看看大家造了什么？图片集里有 100+ 张实机摄影。
        </p>
        <div class="closing__actions">
          <a :href="site.galleryUrl" target="_blank" rel="noopener noreferrer" class="btn btn--lg">
            前往图片集<span class="btn__arrow" aria-hidden="true">↗</span>
          </a>
          <a
            :href="site.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--stone btn--lg"
          >
            GitHub 仓库
          </a>
        </div>
      </div>    </section>
  </div>
</template>

<style scoped>
/* ===========================================================
   HERO
   =========================================================== */

.hero {
  position: relative;
  overflow: hidden;
  padding: 72px 0 88px;
  border-bottom: 2px solid var(--border);
}

.hero__ghost {
  position: absolute;
  right: -2vw;
  bottom: -4vw;
  font-size: clamp(160px, 26vw, 380px);
  line-height: 0.8;
  color: var(--text);
  opacity: 0.035;
  pointer-events: none;
  user-select: none;
}

.hero__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 60% 55% at 72% 30%, var(--glow), transparent 70%),
    radial-gradient(
      ellipse 45% 40% at 4% 90%,
      color-mix(in srgb, var(--lapis) 12%, transparent),
      transparent 72%
    );
}

.hero__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 56px;
  align-items: center;
}

.hero__title {
  margin: 20px 0 0;
  line-height: 0;
}

.hero__logo {
  display: block;
  width: min(100%, 540px);
  height: auto;
  filter: drop-shadow(7px 7px 0 var(--shadow-hard));
}

.hero__desc {
  margin: 26px 0 0;
  max-width: 42ch;
  color: var(--text-dim);
  font-size: 15.5px;
  line-height: 1.8;
}

.hero__status {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
  padding: 8px 14px;
  border: 2px solid var(--border);
  background: var(--surface);
  box-shadow: 3px 3px 0 var(--shadow-soft);
  font-size: 13.5px;
}

.hero__status strong {
  color: var(--text);
}

.hero__status-note {
  color: var(--text-faint);
  font-size: 12.5px;
}

.lamp {
  width: 10px;
  height: 10px;
  background: var(--redstone);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--redstone) 28%, transparent);
  animation: lamp-blink 2.6s steps(1, end) infinite;
}

@keyframes lamp-blink {
  0%,
  62% {
    opacity: 1;
  }
  63%,
  100% {
    opacity: 0.35;
  }
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}

.hero__ip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 26px;
}

.hero__ip-alt {
  color: var(--text-faint);
  font-size: 12px;
}

/* 截图卡：倾斜、硬投影、粗描边 */
.hero__visual {
  position: relative;
}

.shot {
  position: relative;
  margin: 0;
  border: 4px solid var(--border-strong);
  background: var(--surface);
  box-shadow: 14px 14px 0 var(--shadow-hard);
  transform: rotate(-1.6deg);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.shot:hover {
  transform: rotate(0deg) translate(-4px, -4px);
  box-shadow: 20px 20px 0 var(--shadow-hard);
}

.shot img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.shot__badge {
  position: absolute;
  left: -22px;
  bottom: -26px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: 2px solid var(--border-strong);
  background: var(--surface);
  box-shadow: 6px 6px 0 var(--shadow-hard);
}

.shot__badge-icon {
  display: block;
  width: 40px;
  height: 40px;
  border-radius: 4px;
  box-shadow: 2px 2px 0 var(--shadow-soft);
}

.shot__badge-title {
  margin: 0;
  font-family: var(--font-pixel);
  font-size: 12px;
  letter-spacing: 0.08em;
}

.shot__badge-sub {
  margin: 4px 0 0;
  color: var(--text-faint);
  font-size: 11px;
}

/* ===========================================================
   MARQUEE
   =========================================================== */

.marquee {
  overflow: hidden;
  border-bottom: 2px solid var(--border);
  background: var(--bg-elev);
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 44s linear infinite;
  will-change: transform;
}

.marquee:hover .marquee__track {
  animation-play-state: paused;
}

.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: 22px;
  padding: 14px 22px;
  font-family: var(--font-pixel);
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--text-faint);
  white-space: nowrap;
}

.marquee__sep {
  width: 8px;
  height: 8px;
  background: var(--grass);
  opacity: 0.55;
}

@keyframes marquee-scroll {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

/* ===========================================================
   STATS
   =========================================================== */

.stats-band {
  border-bottom: 2px solid var(--border);
  background: var(--bg);
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.stat {
  padding: 34px 28px 32px;
  border-left: 2px solid var(--border);
}

.stat:first-child {
  border-left: 0;
  padding-left: 0;
}

.stat__label {
  margin: 0;
  font-family: var(--font-pixel);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.stat__value {
  display: block;
  width: 100%;
  margin: 12px 0 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 19px;
  font-weight: 700;
  line-height: 1.2;
  text-align: left;
  word-break: break-all;
}

.stat__value.is-numeric {
  font-family: var(--font-pixel);
  font-size: clamp(34px, 3.6vw, 48px);
  letter-spacing: 0.01em;
}

.stat__value--action {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.stat__value--action:hover {
  color: var(--grass);
}

.stat__copy {
  flex-shrink: 0;
  padding: 1px 6px;
  border: 1px solid var(--border-strong);
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: 700;
  color: var(--text-faint);
}

.stat__note {
  margin: 10px 0 0;
  color: var(--text-faint);
  font-size: 12px;
}

/* ===========================================================
   BENTO
   =========================================================== */

.section__head--wide {
  align-items: flex-end;
}

.section__head--wide .section__desc {
  max-width: 34ch;
  text-align: right;
}

.bento {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-auto-rows: minmax(196px, auto);
  gap: 18px;
}

.bento__card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  padding: 24px;
  border: 2px solid var(--border);
  background: var(--surface);
  color: var(--text);
  text-decoration: none;
  box-shadow: 6px 6px 0 var(--shadow-soft);
  transition:
    transform 0.16s ease,
    border-color 0.2s ease;
}

.bento__card:hover {
  transform: translate(-3px, -3px);
  border-color: var(--border-strong);
  box-shadow: 10px 10px 0 var(--shadow-soft);
}

.bento__card--lg {
  grid-column: span 3;
  grid-row: span 2;
}

.bento__card--md {
  grid-column: span 3;
}

.bento__card--sm {
  grid-column: span 2;
}

.bento__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.bento__title {
  margin: 2px 0 0;
  font-size: 19px;
  font-weight: 900;
  line-height: 1.3;
}

.bento__desc {
  margin: 0;
  flex: 1;
  color: var(--text-dim);
  font-size: 13.5px;
  line-height: 1.7;
}

.bento__more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  color: var(--grass);
  font-size: 12.5px;
  font-weight: 800;
}

.bento__card:hover .bento__more {
  gap: 12px;
}

/* 图片型大卡 */
.bento__card--image {
  justify-content: flex-end;
  min-height: 380px;
  border-color: var(--border-strong);
}

.bento__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.55;
  transition: opacity 0.3s ease, transform 0.6s ease;
}

.bento__card--image:hover .bento__bg {
  opacity: 0.7;
  transform: scale(1.04);
}

.bento__card--image::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    color-mix(in srgb, var(--bg) 92%, transparent) 0%,
    color-mix(in srgb, var(--bg) 55%, transparent) 45%,
    transparent 100%
  );
  pointer-events: none;
}

.bento__card--image > *:not(.bento__bg) {
  position: relative;
  z-index: 1;
}

.bento__card--image .bento__title {
  font-size: clamp(24px, 2.6vw, 34px);
  letter-spacing: -0.01em;
}

.bento__card--image .bento__desc {
  max-width: 34ch;
  color: var(--text);
  opacity: 0.85;
}

/* ===========================================================
   DOC ROWS
   =========================================================== */

.doc-rows {
  border-top: 2px solid var(--border);
}

.doc-row {
  position: relative;
  display: grid;
  grid-template-columns: 78px minmax(0, 1fr) auto;
  align-items: center;
  gap: 28px;
  padding: 26px 8px;
  border-bottom: 2px solid var(--border);
  color: var(--text);
  text-decoration: none;
  transition: background-color 0.18s ease, padding-left 0.18s ease;
}

.doc-row:hover {
  background: var(--surface);
  padding-left: 20px;
}

.doc-row__num {
  font-size: 26px;
  color: var(--text-faint);
  opacity: 0.7;
  transition: color 0.18s ease;
}

.doc-row:hover .doc-row__num {
  color: var(--grass);
}

.doc-row__main {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.doc-row__title {
  font-size: clamp(20px, 2.6vw, 30px);
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.doc-row__desc {
  color: var(--text-faint);
  font-size: 13px;
}

.doc-row__go {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-faint);
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
  transition: color 0.18s ease, gap 0.18s ease;
}

.doc-row:hover .doc-row__go {
  color: var(--grass);
  gap: 12px;
}

/* ===========================================================
   CLOSING
   =========================================================== */

.closing {
  position: relative;
  overflow: hidden;
  padding: 104px 0 96px;
  border-top: 2px solid var(--border);
  background: var(--bg-elev);
}

.closing__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle at 50% 40%, #000 0%, transparent 72%);
  pointer-events: none;
}

.closing__inner {
  position: relative;
}

.closing__title {
  margin: 18px 0 0;
  font-size: clamp(38px, 7vw, 88px);
  font-weight: 900;
  line-height: 1.06;
  letter-spacing: -0.02em;
}

.closing__desc {
  margin: 26px 0 0;
  max-width: 44ch;
  color: var(--text-dim);
  font-size: 15px;
  line-height: 1.85;
}

.closing__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

/* ===========================================================
   响应式
   =========================================================== */

@media (max-width: 1180px) {
  .hero__inner {
    gap: 40px;
  }
  .shot__badge {
    left: 0;
  }
}

@media (max-width: 1000px) {
  .hero {
    padding: 48px 0 64px;
  }
  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;
  }
  .hero__ghost {
    font-size: 44vw;
  }
  .hero__visual {
    max-width: 620px;
  }
  .shot {
    transform: rotate(-1deg);
  }
  .bento {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .bento__card--lg,
  .bento__card--md {
    grid-column: span 2;
  }
  .bento__card--lg {
    grid-row: span 2;
    min-height: 320px;
  }
  .bento__card--sm {
    grid-column: span 2;
  }
  .section__head--wide .section__desc {
    text-align: left;
  }
}

@media (max-width: 820px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .stat {
    padding: 24px 18px;
    border-left: 2px solid var(--border);
  }
  .stat:nth-child(odd) {
    border-left: 0;
    padding-left: 0;
  }
  .stat:nth-child(n + 3) {
    border-top: 2px solid var(--border);
  }
  .doc-row {
    grid-template-columns: 52px minmax(0, 1fr) auto;
    gap: 16px;
    padding: 20px 4px;
  }
  .doc-row__num {
    font-size: 18px;
  }
  .doc-row__go {
    font-size: 12px;
  }
}

@media (max-width: 680px) {
  .bento {
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: auto;
  }
  .bento__card--lg,
  .bento__card--md,
  .bento__card--sm {
    grid-column: span 1;
    grid-row: auto;
  }
  .bento__card--image {
    min-height: 280px;
  }
  .shot {
    box-shadow: 8px 8px 0 var(--shadow-hard);
  }
  .shot__badge {
    left: 8px;
    bottom: -18px;
    padding: 10px 12px;
  }
  .closing {
    padding: 72px 0 84px;
  }
}

@media (max-width: 460px) {
  .stats {
    grid-template-columns: minmax(0, 1fr);
  }
  .stat {
    border-left: 0;
  }
  .stat + .stat {
    border-top: 2px solid var(--border);
  }
}
</style>
