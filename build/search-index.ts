import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import type { Plugin } from 'vite'

export interface SearchEntry {
  /** 目标路由，例如 /rules */
  route: string
  /** 所属页面标题 */
  page: string
  /** 小节标题 */
  heading: string
  /** 小节锚点 */
  id: string
  /** 小节正文（已去格式） */
  text: string
}

const VIRTUAL_ID = 'virtual:search-index'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

function routeFor(relPath: string): string {
  const clean = relPath.replace(/\\/g, '/').replace(/\.md$/, '')
  if (clean === 'tutorials/index') return '/tutorials'
  if (clean.startsWith('tutorials/')) return `/tutorials/${clean.slice('tutorials/'.length)}`
  if (clean === 'records-borrows') return '/records'
  return `/${clean}`
}

function collectMarkdown(dir: string, base = dir): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectMarkdown(full, base))
    } else if (entry.name.endsWith('.md')) {
      files.push(relative(base, full))
    }
  }
  return files
}

function plainText(md: MarkdownIt, source: string): string {
  const tokens = md.parse(source, {})
  const parts: string[] = []
  for (const token of tokens) {
    if (token.type === 'inline') {
      for (const child of token.children ?? []) {
        if (child.type === 'text' || child.type === 'code_inline') parts.push(child.content)
        else if (child.type === 'softbreak' || child.type === 'hardbreak') parts.push(' ')
      }
    } else if (token.type === 'fence' || token.type === 'code_block') {
      parts.push(token.content)
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

export function buildSearchIndex(contentDir: string): SearchEntry[] {
  const md = new MarkdownIt({ html: true })
  const entries: SearchEntry[] = []

  for (const rel of collectMarkdown(contentDir)) {
    const raw = readFileSync(join(contentDir, rel), 'utf-8')
    const { data, content } = matter(raw)
    const route = routeFor(rel)
    const page = String(data.title ?? route)

    const tokens = md.parse(content.replace(/\[\[toc\]\]/gi, ''), {})
    let heading = page
    let id = ''
    let buffer: string[] = []

    const flush = () => {
      const text = buffer.join(' ').replace(/\s+/g, ' ').trim()
      if (text.length > 20) {
        entries.push({ route, page, heading, id, text: text.slice(0, 700) })
      }
      buffer = []
    }

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]
      if (token.type === 'heading_open' && (token.tag === 'h2' || token.tag === 'h3')) {
        flush()
        const inline = tokens[i + 1]
        heading =
          (inline?.children ?? [])
            .filter((child) => child.type === 'text' || child.type === 'code_inline')
            .map((child) => child.content)
            .join('')
            .trim() || page
        id = token.attrGet('id') ?? ''
        continue
      }
      if (token.type === 'inline') {
        for (const child of token.children ?? []) {
          if (child.type === 'text' || child.type === 'code_inline') buffer.push(child.content)
          else if (child.type === 'softbreak' || child.type === 'hardbreak') buffer.push(' ')
        }
      } else if (token.type === 'fence' || token.type === 'code_block') {
        buffer.push(token.content)
      }
    }
    flush()
  }

  return entries
}

/**
 * 生成 `virtual:search-index`：构建期把全部 Markdown 切成小节并去格式，
 * 供站内搜索使用（纯静态，无后端）。
 */
export default function searchIndexPlugin(contentDir: string): Plugin {
  return {
    name: 'mc-search-index',
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      for (const rel of collectMarkdown(contentDir)) {
        this.addWatchFile(join(contentDir, rel))
      }
      const index = buildSearchIndex(contentDir)
      return `export default ${JSON.stringify(index)}`
    }
  }
}

export { plainText }
