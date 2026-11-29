<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { mainNav } from '@/config/navigation'
import { site } from '@/config/site'
import ThemeToggle from './ThemeToggle.vue'
import SearchDialog from './SearchDialog.vue'

const route = useRoute()
const stuck = ref(false)
const drawerOpen = ref(false)
const progressBar = ref<HTMLElement | null>(null)
const searchOpen = ref(false)

let frame = 0

function onScroll() {
  if (frame) return
  frame = window.requestAnimationFrame(() => {
    frame = 0
    const y = window.scrollY
    stuck.value = y > 8

    // 直接写 DOM，避免每帧触发组件重渲染
    const max = document.documentElement.scrollHeight - window.innerHeight
    const ratio = max > 0 ? Math.min(1, y / max) : 0
    if (progressBar.value) {
      progressBar.value.style.transform = `scaleX(${ratio})`
    }
  })
}

function isActive(to?: string) {
  if (!to) return false
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

watch(
  () => route.fullPath,
  () => {
    drawerOpen.value = false
  }
)

watch(drawerOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

function onGlobalKey(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const typing =
    !!target &&
    (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
  if (typing) return

  if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
    event.preventDefault()
    searchOpen.value = true
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onGlobalKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onGlobalKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site-header" :class="{ 'is-stuck': stuck }">
    <div class="header__bar container">
      <RouterLink to="/" class="brand" aria-label="返回首页">
        <img class="brand__icon" src="/server-icon.png" width="34" height="34" alt="" />
        <span class="brand__text">
          <span class="brand__name pixel-text">LEIPISHU</span>
          <span class="brand__sub">服务器</span>
        </span>
      </RouterLink>

      <nav class="nav" aria-label="主导航">
        <template v-for="item in mainNav" :key="item.label">
          <RouterLink
            v-if="item.to"
            :to="item.to"
            class="nav__link"
            :class="{ 'is-active': isActive(item.to) }"
          >
            {{ item.label }}
          </RouterLink>
          <a
            v-else
            :href="item.href"
            class="nav__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ item.label }}<span class="nav__ext" aria-hidden="true">↗</span>
          </a>
        </template>
      </nav>

      <div class="header__actions">
        <button class="search-btn" type="button" aria-label="搜索站内内容" @click="searchOpen = true">
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path
              d="M6.6 1.4a5.2 5.2 0 0 1 4.1 8.4l3.4 3.4-1.2 1.2-3.4-3.4A5.2 5.2 0 1 1 6.6 1.4Zm0 1.8a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z"
              fill="currentColor"
            />
          </svg>
          <span class="search-btn__label">搜索</span>
          <kbd class="search-btn__kbd">/</kbd>
        </button>
        <ThemeToggle />
        <button
          class="burger"
          type="button"
          :aria-expanded="drawerOpen"
          aria-controls="mobile-drawer"
          :aria-label="drawerOpen ? '关闭菜单' : '打开菜单'"
          @click="drawerOpen = !drawerOpen"
        >
          <span class="burger__bar" :class="{ 'is-open': drawerOpen }" />
          <span class="burger__bar" :class="{ 'is-open': drawerOpen }" />
          <span class="burger__bar" :class="{ 'is-open': drawerOpen }" />
        </button>
      </div>
    </div>

    <div ref="progressBar" class="header__progress" aria-hidden="true" />
  </header>

  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="drawerOpen" id="mobile-drawer" class="drawer">
        <button class="drawer__search" type="button" @click="searchOpen = true">
          <span>搜索站内内容</span>
          <span class="drawer__arrow" aria-hidden="true">/</span>
        </button>

        <nav class="drawer__nav" aria-label="移动端导航">
          <template v-for="item in mainNav" :key="`m-${item.label}`">
            <RouterLink
              v-if="item.to"
              :to="item.to"
              class="drawer__link"
              :class="{ 'is-active': isActive(item.to) }"
            >
              <span>{{ item.label }}</span>
              <span class="drawer__arrow" aria-hidden="true">→</span>
            </RouterLink>
            <a
              v-else
              :href="item.href"
              class="drawer__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{{ item.label }}</span>
              <span class="drawer__arrow" aria-hidden="true">↗</span>
            </a>
          </template>
        </nav>

        <div class="drawer__foot">
          <p class="drawer__label">服务器地址</p>
          <code class="drawer__addr">{{ site.address }}</code>
          <p class="drawer__hint">{{ site.version }} · {{ site.loader }} · {{ site.statusLabel }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>

  <SearchDialog v-model="searchOpen" />
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 60;
  border-bottom: 2px solid transparent;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    backdrop-filter 0.25s ease;
}

.site-header.is-stuck {
  background: var(--bg);
  border-bottom-color: var(--border);
}

.header__bar {
  display: flex;
  align-items: center;
  gap: 20px;
  height: var(--header-h);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  text-decoration: none;
  color: var(--text);
}

.brand__icon {
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 4px;
  box-shadow: 2px 2px 0 var(--shadow-soft);
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.brand__name {
  font-size: 14px;
  letter-spacing: 0.08em;
}

.brand__sub {
  margin-top: 3px;
  font-size: 10px;
  letter-spacing: 0.34em;
  color: var(--text-faint);
}

.nav {
  display: flex;
  align-items: center;
  gap: 1px;
  margin-left: auto;
}

.nav__link {
  position: relative;
  padding: 9px 9px;
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.16s ease;
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 9px;
  right: 9px;
  bottom: 3px;
  height: 3px;
  background: var(--grass);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.18s ease;
}

.nav__link:hover {
  color: var(--text);
}

.nav__link:hover::after,
.nav__link.is-active::after {
  transform: scaleX(1);
}

.nav__link.is-active {
  color: var(--text);
}

.nav__ext {
  margin-left: 4px;
  font-family: var(--font-body);
  font-size: 11px;
  opacity: 0.6;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 6px;
}

.search-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 9px;
  border: 2px solid var(--border-strong);
  border-radius: 2px;
  background: var(--surface-2);
  color: var(--text-dim);
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 3px 0 var(--border-strong);
  transition:
    transform 0.12s ease,
    color 0.16s ease;
}

.search-btn:hover {
  color: var(--text);
}

.search-btn:active {
  transform: translateY(3px);
  box-shadow: none;
}

.search-btn__kbd {
  padding: 0 4px;
  border: 1px solid var(--border-strong);
  color: var(--text-faint);
  font-family: var(--font-pixel);
  font-size: 9px;
}

.drawer__search {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border: 2px dashed var(--border);
  background: var(--surface);
  color: var(--text-dim);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}

.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 38px;
  height: 34px;
  padding: 0 8px;
  border: 2px solid var(--border-strong);
  border-radius: 2px;
  background: var(--surface-2);
  cursor: pointer;
  box-shadow: 0 3px 0 var(--border-strong);
}

.burger__bar {
  display: block;
  height: 2px;
  width: 100%;
  background: var(--text);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.burger__bar.is-open:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.burger__bar.is-open:nth-child(2) {
  opacity: 0;
}

.burger__bar.is-open:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

.header__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: var(--grass);
  transform-origin: left;
  transform: scaleX(0);
  opacity: 0.85;
}

/* ---------- 移动端抽屉 ---------- */

.drawer {
  position: fixed;
  top: var(--header-h);
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 55;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 20px 20px 40px;
  overflow-y: auto;
  background: var(--bg);
  border-top: 2px solid var(--border);
}

.drawer__nav {
  display: flex;
  flex-direction: column;
}

.drawer__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 4px;
  border-bottom: 2px solid var(--border);
  color: var(--text);
  font-size: 16px;
  font-weight: 800;
  text-decoration: none;
}

.drawer__link.is-active {
  color: var(--grass);
}

.drawer__arrow {
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--text-faint);
}

.drawer__foot {
  margin-top: auto;
  padding: 16px;
  border: 2px dashed var(--border);
  background: var(--surface);
}

.drawer__label {
  margin: 0 0 6px;
  font-family: var(--font-pixel);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.drawer__addr {
  display: block;
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 700;
  color: var(--grass);
}

.drawer__hint {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--text-faint);
}

.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.24s ease, opacity 0.24s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

@media (max-width: 1380px) {
  .search-btn__label,
  .search-btn__kbd {
    display: none;
  }
  .search-btn {
    width: 38px;
    justify-content: center;
    padding: 0;
  }
}

@media (max-width: 1080px) {
  .nav {
    display: none;
  }
  .burger {
    display: flex;
  }
  .header__actions {
    margin-left: auto;
  }
}
</style>
