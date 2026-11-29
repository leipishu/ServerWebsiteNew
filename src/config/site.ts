/**
 * 站点级配置：改这里就能改全站展示的服务器信息。
 */
export const site = {
  /** 英文标识，用于品牌标题 */
  name: 'Leipishu',
  /** 中文名 */
  nameCn: '雷劈树服务器',
  /** 一句话定位 */
  tagline: '1.20.1 服务器永远不会永久关停，期待下次再见。',

  /** 运行状态：paused | online | offline */
  status: 'paused' as 'paused' | 'online' | 'offline',
  statusLabel: '暂停运行',
  statusNote: '预计重启时间：不早于 2027-07',

  edition: 'Java Edition',
  version: '1.20.1',
  loader: 'Forge 47.3.0',

  address: 'play.leipishu.com',
  addressAlt: 'play.simpfun.cn:13808',
  seed: '-13954896276712924',

  galleryUrl: 'https://www.leipishu.com/gallery/minecraft',
  repoUrl: 'https://github.com/leipishu/ServerWebsiteNew',
  issueUrl: 'https://github.com/leipishu/ServerWebsiteNew/issues',
  chunkbaseUrl: 'https://www.chunkbase.com/apps/seed-map',

  since: 2024,
  /** 备案数据最后更新日期，改动 records.ts 时同步修改 */
  recordsUpdated: '2026-07-12'
} as const

export type SiteConfig = typeof site
