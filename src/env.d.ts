/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module '*.md' {
  import type { DocModule } from '@/types'
  const doc: DocModule
  export default doc
}

declare module 'virtual:search-index' {
  import type { SearchEntry } from '../build/search-index'
  const index: SearchEntry[]
  export default index
}
