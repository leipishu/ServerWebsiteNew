declare module 'markdown-it-container' {
  import type MarkdownIt from 'markdown-it'

  export interface ContainerOptions {
    validate?: (params: string) => boolean
    render?: (tokens: any[], idx: number, options: any, env: any, self: any) => string
  }

  export default function container(
    md: MarkdownIt,
    name: string,
    options?: ContainerOptions
  ): void
}
