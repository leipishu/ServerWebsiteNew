import { site } from './site'

export type BlockVariant =
  | 'grass'
  | 'dirt'
  | 'stone'
  | 'diamond'
  | 'gold'
  | 'redstone'
  | 'lapis'
  | 'emerald'

export interface HomeFeature {
  block: BlockVariant
  title: string
  desc: string
  /** 站内路由 */
  to?: string
  /** 站外链接 */
  href?: string
  tag?: string
  /** 卡片在 6 列网格中的占位：lg = 3×2，md = 3×1，sm = 2×1 */
  span: 'lg' | 'md' | 'sm'
  /** 大卡片可铺一张实机截图 */
  image?: { src: string; alt: string }
}

export const homeFeatures: HomeFeature[] = [
  {
    block: 'diamond',
    title: '服务器图片集',
    desc: '来自玩家与腐竹的实机摄影，支持原图下载。',
    href: site.galleryUrl,
    tag: '图集',
    span: 'lg',
    image: { src: '/gallery/world-02.webp', alt: '服务器内的灯笼夜景' }
  },
  {
    block: 'grass',
    title: '服务器守则',
    desc: '全 OP 制度下的指令边界、财产与机器规则，以及违规处理分级。',
    to: '/rules',
    tag: '公约',
    span: 'md'
  },
  {
    block: 'gold',
    title: '备案系统',
    desc: '房屋与宠物登记在册后才受公约保护，条目由配置文件驱动。',
    to: '/records',
    tag: '备案',
    span: 'md'
  },
  {
    block: 'redstone',
    title: '暂停运行',
    desc: '服务器已暂停，预计重启时间不早于 2027-07。',
    to: '/notices',
    tag: '状态',
    span: 'sm'
  },
  {
    block: 'lapis',
    title: '游玩方式',
    desc: `${site.version} + ${site.loader}，通过 ${site.address} 加入。`,
    to: '/troubleshooting',
    tag: '连接',
    span: 'sm'
  },
  {
    block: 'stone',
    title: '世界种子',
    desc: `${site.seed}，可配合 Chunkbase 查询结构。`,
    href: site.chunkbaseUrl,
    tag: '种子',
    span: 'sm'
  }
]

export interface HomeStat {
  label: string
  value: string
  note?: string
  copy?: boolean
  /** 数值型（用像素大字号展示） */
  numeric?: boolean
}

export const homeStats: HomeStat[] = [
  { label: '运行状态', value: site.statusLabel, note: site.statusNote },
  { label: '游戏版本', value: site.version, note: site.loader, numeric: true },
  { label: '连接地址', value: site.address, note: `备用 ${site.addressAlt}`, copy: true },
  { label: '世界种子', value: site.seed, note: '配合 Chunkbase 使用', copy: true }
]

/** 跑马灯文字，重复两遍实现无缝滚动 */
export const marqueeItems = [
  `${site.name.toUpperCase()} SMP`,
  site.version,
  site.loader,
  `EST. ${site.since}`,
  'SURVIVAL · REDSTONE · COMMUNITY',
  site.address
]
