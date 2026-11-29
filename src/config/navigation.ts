import { site } from './site'

export interface NavItem {
  label: string
  /** 站内路由 */
  to?: string
  /** 站外地址 */
  href?: string
  /** 简短说明，用于首页文档入口 */
  desc?: string
}

export const mainNav: NavItem[] = [
  { label: '首页', to: '/' },
  { label: '服务器准则', to: '/rules', desc: '公约、处罚标准与豁免条款' },
  { label: '服务器公告', to: '/notices', desc: '模组变更、处罚与升级通知' },
  { label: '服务器备案', to: '/records', desc: '房屋与宠物的财产备案' },
  { label: '服务器教程', to: '/tutorials', desc: '工具、模组与备份指引' },
  { label: '常见错误', to: '/troubleshooting', desc: '连接失败的自查流程' },
  { label: '服务器机器', to: '/machines', desc: '生电机器清单与使用指南' },
  { label: '图片集', href: site.galleryUrl }
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: '服务器文档',
    items: [
      { label: '服务器准则', to: '/rules' },
      { label: '服务器公告', to: '/notices' },
      { label: '服务器备案', to: '/records' }
    ]
  },
  {
    title: '帮助与资源',
    items: [
      { label: '服务器教程', to: '/tutorials' },
      { label: '常见错误解决', to: '/troubleshooting' },
      { label: '服务器机器', to: '/machines' }
    ]
  },
  {
    title: '外部链接',
    items: [
      { label: '服务器图片集', href: site.galleryUrl },
      { label: 'Chunkbase 种子地图', href: site.chunkbaseUrl },
      { label: 'GitHub 仓库', href: site.repoUrl }
    ]
  }
]
