<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import index from 'virtual:search-index'
import type { SearchEntry } from '../../build/search-index'

const open = defineModel<boolean>({ default: false })

const router = useRouter()
const query = ref('')
const active = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)
const listEl = ref<HTMLElement | null>(null)

interface Hit {
  entry: SearchEntry
  snippet: string
}

const terms = computed(() =>
  query.value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
)

function countOccurrences(haystack: string, needle: string) {
  let count = 0
  let from = 0
  while (true) {
    const at = haystack.indexOf(needle, from)
    if (at === -1) break
    count += 1
    from = at + needle.length
  }
  return count
}

const hits = computed<Hit[]>(() => {
  const list = terms.value
  if (!list.length) return []

  const scored: { entry: SearchEntry; score: number }[] = []

  for (const entry of index) {
    const heading = entry.heading.toLowerCase()
    const body = entry.text.toLowerCase()
    const haystack = `${heading} ${body}`

    let score = 0
    let matchedAll = true

    for (const term of list) {
      if (!haystack.includes(term)) {
        matchedAll = false
        break
      }
      score += countOccurrences(heading, term) * 12
      score += Math.min(countOccurrences(body, term), 6)
      if (entry.page.toLowerCase().includes(term)) score += 6
    }

    if (matchedAll) scored.push({ entry, score })
  }

  scored.sort((a, b) => b.score - a.score)

  return scored.slice(0, 12).map(({ entry }) => {
    const lower = entry.text.toLowerCase()
    const at = list.map((term) => lower.indexOf(term)).filter((i) => i >= 0).sort((a, b) => a - b)[0]
    const start = Math.max(0, (at ?? 0) - 26)
    const snippet = entry.text.slice(start, start + 120)
    return { entry, snippet: (start > 0 ? '…' : '') + snippet + '…' }
  })
})

const hasQuery = computed(() => terms.value.length > 0)

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function highlight(value: string) {
  let out = escapeHtml(value)
  for (const term of terms.value) {
    const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    out = out.replace(new RegExp(`(${safe})`, 'gi'), '<mark>$1</mark>')
  }
  return out
}

function go(hit: Hit) {
  const { route, id } = hit.entry
  open.value = false
  router.push({ path: route, hash: id ? `#${id}` : '' })
}

function move(step: number) {
  if (!hits.value.length) return
  const next = active.value + step
  active.value = (next + hits.value.length) % hits.value.length
  nextTick(() => {
    const el = listEl.value?.querySelector<HTMLElement>(`[data-idx="${active.value}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    open.value = false
    return
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    move(1)
    return
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    move(-1)
    return
  }
  if (event.key === 'Enter' && hits.value[active.value]) {
    event.preventDefault()
    go(hits.value[active.value])
  }
}

watch(query, () => {
  active.value = 0
})

watch(open, async (value) => {
  if (value) {
    query.value = ''
    active.value = 0
    await nextTick()
    inputEl.value?.focus()
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="search">
      <div v-if="open" class="search" role="dialog" aria-modal="true" aria-label="站内搜索">
        <div class="search__backdrop" @click="open = false" />

        <div class="search__panel" @keydown="onKeydown">
          <div class="search__bar">
            <svg class="search__icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path
                d="M6.6 1.4a5.2 5.2 0 0 1 4.1 8.4l3.4 3.4-1.2 1.2-3.4-3.4A5.2 5.2 0 1 1 6.6 1.4Zm0 1.8a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z"
                fill="currentColor"
              />
            </svg>
            <input
              ref="inputEl"
              v-model="query"
              class="search__input"
              type="search"
              placeholder="搜索准则、公告、教程、报错…"
              autocomplete="off"
              spellcheck="false"
            />
            <kbd class="search__kbd">ESC</kbd>
          </div>

          <div ref="listEl" class="search__results">
            <template v-if="hasQuery && hits.length">
              <button
                v-for="(hit, i) in hits"
                :key="`${hit.entry.route}-${hit.entry.id}-${i}`"
                type="button"
                class="search__hit"
                :class="{ 'is-active': i === active }"
                :data-idx="i"
                @mouseenter="active = i"
                @click="go(hit)"
              >
                <span class="search__hit-head">
                  <span class="search__hit-page">{{ hit.entry.page }}</span>
                  <span class="search__hit-title" v-html="highlight(hit.entry.heading)" />
                </span>
                <span class="search__hit-snippet" v-html="highlight(hit.snippet)" />
              </button>
            </template>

            <p v-else-if="hasQuery" class="search__empty">
              没有找到相关内容，换个关键词试试。
            </p>

            <div v-else class="search__tips">
              <p class="search__tips-title">可以试试</p>
              <div class="search__chips">
                <button
                  v-for="word in ['矿透', '卡服机', '模组', '租借', '连接超时', '刷沙机']"
                  :key="word"
                  type="button"
                  class="search__chip"
                  @click="query = word"
                >
                  {{ word }}
                </button>
              </div>
            </div>
          </div>

          <div class="search__foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
            <span><kbd>Enter</kbd> 打开</span>
            <span><kbd>Esc</kbd> 关闭</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 12vh 20px 20px;
}

.search__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.62);
}

.search__panel {
  position: relative;
  width: min(100%, 660px);
  max-height: 70vh;
  display: flex;
  flex-direction: column;
  border: 2px solid var(--border-strong);
  background: var(--surface);
  box-shadow: 10px 10px 0 var(--shadow-hard);
}

.search__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 2px solid var(--border);
}

.search__icon {
  flex-shrink: 0;
  color: var(--text-faint);
}

.search__input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: none;
  color: var(--text);
  font-family: inherit;
  font-size: 15px;
  outline: none;
}

.search__input::placeholder {
  color: var(--text-faint);
}

.search__kbd,
.search__foot kbd {
  padding: 1px 5px;
  border: 1px solid var(--border-strong);
  color: var(--text-faint);
  font-family: var(--font-pixel);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.search__results {
  overflow-y: auto;
  padding: 8px;
}

.search__hit {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-left: 3px solid transparent;
  background: none;
  text-align: left;
  cursor: pointer;
}

.search__hit.is-active {
  border-left-color: var(--grass);
  background: var(--surface-2);
}

.search__hit-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.search__hit-page {
  font-family: var(--font-pixel);
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.search__hit-title {
  color: var(--text);
  font-size: 14px;
  font-weight: 800;
}

.search__hit-snippet {
  color: var(--text-dim);
  font-size: 12.5px;
  line-height: 1.6;
}

.search__hit :deep(mark) {
  padding: 0 2px;
  background: var(--grass);
  color: var(--on-accent);
}

.search__empty {
  margin: 0;
  padding: 26px 16px;
  color: var(--text-faint);
  font-size: 13px;
  text-align: center;
}

.search__tips {
  padding: 16px;
}

.search__tips-title {
  margin: 0 0 10px;
  font-family: var(--font-pixel);
  font-size: 9px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.search__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.search__chip {
  padding: 5px 10px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text-dim);
  font-size: 12.5px;
  cursor: pointer;
}

.search__chip:hover {
  border-color: var(--grass);
  color: var(--text);
}

.search__foot {
  display: flex;
  gap: 18px;
  padding: 9px 16px;
  border-top: 2px solid var(--border);
  color: var(--text-faint);
  font-size: 11px;
}

.search-enter-active,
.search-leave-active {
  transition: opacity 0.16s ease;
}

.search-enter-active .search__panel,
.search-leave-active .search__panel {
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.search-enter-from,
.search-leave-to {
  opacity: 0;
}

.search-enter-from .search__panel,
.search-leave-to .search__panel {
  transform: translateY(-10px);
}
</style>
