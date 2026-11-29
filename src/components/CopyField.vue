<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps<{
  value: string
  label?: string
}>()

const state = ref<'idle' | 'ok' | 'fail'>('idle')
let timer: number | undefined

async function copy() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(props.value)
    } else {
      const helper = document.createElement('textarea')
      helper.value = props.value
      helper.style.position = 'fixed'
      helper.style.opacity = '0'
      document.body.appendChild(helper)
      helper.select()
      document.execCommand('copy')
      helper.remove()
    }
    state.value = 'ok'
  } catch {
    state.value = 'fail'
  }

  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    state.value = 'idle'
  }, 1800)
}

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <button
    class="copy-field"
    type="button"
    :aria-label="`复制${label ?? '内容'}：${value}`"
    @click="copy"
  >
    <span v-if="label" class="copy-field__label">{{ label }}</span>
    <code class="copy-field__value">{{ value }}</code>
    <span class="copy-field__action" :class="{ 'is-ok': state === 'ok', 'is-fail': state === 'fail' }">
      {{ state === 'ok' ? '已复制' : state === 'fail' ? '复制失败' : '复制' }}
    </span>
    <span class="sr-only" aria-live="polite">{{ state === 'ok' ? '已复制到剪贴板' : '' }}</span>
  </button>
</template>

<style scoped>
.copy-field {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  max-width: 100%;
  padding: 9px 12px;
  border: 2px solid var(--border);
  border-radius: 2px;
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  text-align: left;
  box-shadow: 3px 3px 0 var(--shadow-soft);
  transition:
    border-color 0.18s ease,
    transform 0.1s ease,
    box-shadow 0.1s ease;
}

.copy-field:hover {
  border-color: var(--grass);
}

.copy-field:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 var(--shadow-soft);
}

.copy-field__label {
  font-family: var(--font-pixel);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-faint);
  white-space: nowrap;
}

.copy-field__value {
  font-family: var(--font-mono);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.copy-field__action {
  margin-left: auto;
  padding: 2px 8px;
  border: 1px solid var(--border-strong);
  font-size: 11px;
  font-weight: 700;
  color: var(--text-dim);
  white-space: nowrap;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.copy-field__action.is-ok {
  color: var(--grass);
  border-color: var(--grass);
}

.copy-field__action.is-fail {
  color: var(--redstone);
  border-color: var(--redstone);
}
</style>
