import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import container from 'markdown-it-container'
import hljs from 'highlight.js'
import type { Plugin } from 'vite'

export interface TocEntry {
  id: string
  text: string
  level: number
}

const CALLOUT_TITLES: Record<string, string> = {
  tip: '提示',
  info: '说明',
  warning: '注意',
  danger: '警告',
  details: '展开查看'
}

/**
 * 标题锚点 slug：保留中英文与数字，其余符号折叠为连字符。
 * 这样 `/rules#游戏公平性` 这类中文锚点依然可读。
 */
function slugify(raw: string): string {
  const slug = raw
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '')
  return slug || 'section'
}

function createRenderer(): MarkdownIt {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    breaks: false,
    typographer: false
  })

  md.options.highlight = (code, lang) => {
    const language = (lang || '').trim().toLowerCase()
    const body =
      language && hljs.getLanguage(language)
        ? hljs.highlight(code, { language, ignoreIllegals: true }).value
        : md.utils.escapeHtml(code)
    return `<pre class="code-block" data-lang="${md.utils.escapeHtml(
      language || 'text'
    )}"><code class="hljs">${body}</code></pre>`
  }

  md.use(anchor, {
    level: [2, 3, 4],
    slugify,
    permalink: anchor.permalink.linkInsideHeader({
      symbol: '#',
      placement: 'before',
      class: 'header-anchor',
      ariaHidden: true
    })
  })

  for (const [name, defaultTitle] of Object.entries(CALLOUT_TITLES)) {
    md.use(container, name, {
      render(tokens: any[], idx: number) {
        const token = tokens[idx]
        const inlineTitle = token.info.trim().slice(name.length).trim()
        const title = inlineTitle ? md.utils.escapeHtml(inlineTitle) : defaultTitle

        if (token.nesting === 1) {
          if (name === 'details') {
            return `<details class="details"><summary class="details__summary">${title}</summary><div class="details__body">\n`
          }
          return `<div class="callout callout--${name}"><p class="callout__title">${title}</p><div class="callout__body">\n`
        }
        return name === 'details' ? `</div></details>\n` : `</div></div>\n`
      }
    })
  }

  // 外链统一新窗口打开
  const fallbackLink = (tokens: any, idx: number, options: any, env: any, self: any) =>
    self.renderToken(tokens, idx, options)
  const defaultLinkOpen = md.renderer.rules.link_open || fallbackLink
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet('href') || ''
    if (/^https?:/i.test(href)) {
      tokens[idx].attrSet('target', '_blank')
      tokens[idx].attrSet('rel', 'noopener noreferrer')
    }
    return defaultLinkOpen(tokens, idx, options, env, self)
  }

  // 带 cards: true 的文档，把每个 h3 段落包成一张“物品栏卡片”
  md.core.ruler.push('mc_card_wrap', (state) => {
    if (!state.env || !state.env.cards) return

    const out: any[] = []
    let opened = false
    const htmlBlock = (content: string) => {
      const token = new state.Token('html_block', '', 0)
      token.content = content
      token.block = true
      return token
    }

    for (const token of state.tokens) {
      if (token.type === 'heading_open') {
        // h2 结束上一组卡片，h3 开始一张新卡片
        if (token.tag === 'h2' && opened) {
          out.push(htmlBlock('</section>'))
          opened = false
        } else if (token.tag === 'h3') {
          if (opened) out.push(htmlBlock('</section>'))
          out.push(htmlBlock('<section class="mc-card">'))
          opened = true
        }
      }
      out.push(token)
    }
    if (opened) out.push(htmlBlock('</section>'))
    state.tokens = out
  })

  return md
}

function collectToc(md: MarkdownIt, body: string): TocEntry[] {
  const tokens = md.parse(body, {})
  const toc: TocEntry[] = []

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    if (token.type !== 'heading_open') continue
    if (token.tag !== 'h2' && token.tag !== 'h3') continue

    const inline = tokens[i + 1]
    if (!inline || inline.type !== 'inline') continue

    const text = (inline.children || [])
      .filter((child) => child.type === 'text' || child.type === 'code_inline')
      .map((child) => child.content)
      .join('')
      .trim()

    const id = token.attrGet('id')
    if (id) toc.push({ id, text, level: Number(token.tag.slice(1)) })
  }

  return toc
}

/**
 * 把 .md 编译成 Vue 可直接消费的数据模块：
 * `export default { html, toc, frontmatter }`
 */
export default function markdownDocs(): Plugin {
  return {
    name: 'mc-markdown-docs',
    enforce: 'pre',
    transform(source, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('.md')) return null

      const { data, content } = matter(source)
      const md = createRenderer()
      const body = content.replace(/\[\[toc\]\]/gi, '')
      const env = { cards: data.cards === true }

      // 表格统一套一层横向滚动容器，避免窄屏撑破版面
      const html = md
        .render(body, env)
        .replace(/<table>/g, '<div class="table-scroll"><table>')
        .replace(/<\/table>/g, '</table></div>')

      const toc = collectToc(md, body)

      // YAML 会把 date 解析成 Date，序列化时统一成 YYYY-MM-DD
      const payload = JSON.stringify({ html, toc, frontmatter: data }, (_key, value) =>
        value instanceof Date ? value.toISOString().slice(0, 10) : value
      )
      return {
        code: `export default ${payload}`,
        map: null
      }
    }
  }
}
