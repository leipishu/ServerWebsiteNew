<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { theme, toggle } = useTheme()
const isDark = computed(() => theme.value === 'dark')
const label = computed(() => (isDark.value ? '切换到浅色模式' : '切换到深色模式'))
</script>

<template>
  <button class="theme-toggle" type="button" :aria-label="label" :title="label" @click="toggle">
    <span class="theme-toggle__icon" :class="{ 'is-dark': isDark }">
      <svg v-if="isDark" viewBox="0 0 16 16" width="17" height="17" aria-hidden="true">
        <defs>
          <mask id="lp-moon-mask">
            <rect width="16" height="16" fill="#fff" />
            <circle cx="11.6" cy="5.8" r="5.6" fill="#000" />
          </mask>
        </defs>
        <circle cx="8" cy="8" r="6" fill="currentColor" mask="url(#lp-moon-mask)" />
      </svg>
      <svg
        v-else
        viewBox="0 0 16 16"
        width="17"
        height="17"
        shape-rendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="4" height="4" fill="currentColor" />
        <rect x="7" y="1" width="2" height="2" fill="currentColor" />
        <rect x="7" y="13" width="2" height="2" fill="currentColor" />
        <rect x="1" y="7" width="2" height="2" fill="currentColor" />
        <rect x="13" y="7" width="2" height="2" fill="currentColor" />
        <rect x="3" y="3" width="2" height="2" fill="currentColor" />
        <rect x="11" y="3" width="2" height="2" fill="currentColor" />
        <rect x="3" y="11" width="2" height="2" fill="currentColor" />
        <rect x="11" y="11" width="2" height="2" fill="currentColor" />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-grid;
  place-items: center;
  width: 38px;
  height: 34px;
  padding: 0;
  border: 2px solid var(--border-strong);
  border-radius: 2px;
  background: var(--surface-2);
  color: var(--text);
  cursor: pointer;
  box-shadow: 0 3px 0 var(--border-strong);
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease,
    color 0.2s ease;
}

.theme-toggle:hover {
  color: var(--gold);
}

.theme-toggle:active {
  transform: translateY(3px);
  box-shadow: 0 0 0 var(--border-strong);
}

.theme-toggle__icon {
  display: grid;
  place-items: center;
  transition: transform 0.35s ease;
}

.theme-toggle__icon.is-dark {
  transform: rotate(-12deg);
}
</style>
