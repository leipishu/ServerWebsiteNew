export interface TocEntry {
  id: string
  text: string
  level: number
}

export interface DocFrontmatter {
  title?: string
  description?: string
  date?: string
  cards?: boolean
  [key: string]: unknown
}

export interface DocModule {
  html: string
  toc: TocEntry[]
  frontmatter: DocFrontmatter
}
