import type { Directive } from 'vue'

let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined') return null
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer?.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  )
  return observer
}

/**
 * v-reveal：元素进入视口时以“方块弹出”的方式出现。
 * 用法：`v-reveal` 或 `v-reveal="120"`（延迟毫秒）。
 */
export const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.dataset.reveal = ''
    if (typeof binding.value === 'number') {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }
    const io = getObserver()
    if (!io) {
      el.classList.add('is-revealed')
      return
    }
    io.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  }
}
