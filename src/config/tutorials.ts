export interface TutorialEntry {
  /** 对应 src/content/tutorials/<slug>.md */
  slug: string
  title: string
  summary: string
  date: string
  tags: string[]
  /** false 表示尚未撰写，卡片置灰 */
  ready: boolean
}

export const tutorials: TutorialEntry[] = [
  {
    slug: 'download-server-files',
    title: '如何下载服务器文件',
    summary: '服务器停服时，用 WinSCP 通过 SFTP 把服务器文件完整备份到本地。',
    date: '2025-06-24',
    tags: ['工具', '备份', 'WinSCP'],
    ready: true
  },
  {
    slug: 'mods',
    title: '服务器模组清单',
    summary: '服务端必装模组与客户端选装模组的版本对照表。',
    date: '筹备中',
    tags: ['模组'],
    ready: false
  },
  {
    slug: 'resourcepack',
    title: '服务器材质包',
    summary: '材质包安装步骤与常见显示问题排查。',
    date: '筹备中',
    tags: ['材质'],
    ready: false
  },
  {
    slug: 'machines',
    title: '服务器机器使用',
    summary: '生电机器的开关机流程与日常维护要点。',
    date: '筹备中',
    tags: ['生电'],
    ready: false
  }
]
