<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import type { DocModule } from '@/types'

const props = defineProps<{ doc: DocModule }>()

const root = ref<HTMLElement | null>(null)
const router = useRouter()

function handleClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  const anchor = target?.closest('a')
  if (!anchor) return

  const href = anchor.getAttribute('href')
  if (!href) return
  if (href.startsWith('#') || anchor.target === '_blank') return

  if (href.startsWith('/')) {
    event.preventDefault()
    router.push(href)
  }
}

/** 给每个代码块加一个复制按钮 */
async function enhance() {
  await nextTick()
  const container = root.value
  if (!container) return

  container.querySelectorAll<HTMLPreElement>('pre.code-block').forEach((pre) => {
    if (pre.querySelector('.code-copy')) return

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'code-copy'
    button.textContent = '复制'
    button.setAttribute('aria-label', '复制代码')

    button.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.textContent ?? ''
      try {
        await navigator.clipboard.writeText(code)
        button.textContent = '已复制'
        button.classList.add('is-copied')
      } catch {
        button.textContent = '复制失败'
      }
      window.setTimeout(() => {
        button.textContent = '复制'
        button.classList.remove('is-copied')
      }, 1600)
    })

    pre.appendChild(button)
  })
}

onMounted(enhance)
watch(() => props.doc, enhance)
</script>

<template>
  <div ref="root" class="prose" @click="handleClick" v-html="doc.html" />
</template>
