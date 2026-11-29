/**
 * 服务器备案数据 —— 新增条目只需在本文件追加即可，页面会自动渲染。
 * 修改后请同步更新 src/config/site.ts 中的 recordsUpdated。
 */

export type ReviewStatus = 'approved' | 'pending' | 'error' | 'failed'

export interface HouseRecord {
  /** 建筑名称 */
  name: string
  /** 建筑类型，如 私人房屋 / 红石建筑 / 公共设施 */
  type: string
  /** 开放状态，如 开放使用 / 仅批准人员 */
  access: string
  /** 审核状态 */
  status: ReviewStatus
  /** 私人建筑：名称与开放状态用警示色强调 */
  private?: boolean
}

export interface PetRecord {
  /** 命名牌上的名称，需全局唯一 */
  name: string
  /** 生物类型，马需要标注颜色 */
  type: string
  /** 居所简述 */
  home: string
  status: ReviewStatus
}

export interface PlayerRecords {
  player: string
  houses: HouseRecord[]
  pets: PetRecord[]
}

export interface BorrowRecord {
  lender: string
  borrower: string
  item: string
  due: string
  interest: string
}

export const statusMeta: Record<ReviewStatus, { label: string; tone: string }> = {
  approved: { label: '已通过', tone: 'ok' },
  pending: { label: '待审核', tone: 'wait' },
  error: { label: '出错', tone: 'warn' },
  failed: { label: '失败', tone: 'bad' }
}

export const records: PlayerRecords[] = [
  {
    player: 'Leipishu',
    houses: [
      {
        name: '胡萝卜田旁云杉小屋',
        type: '私人房屋',
        access: '仅批准人员',
        status: 'approved',
        private: true
      },
      { name: '通天电梯', type: '红石建筑', access: '开放使用', status: 'approved' },
      { name: 'industry 地狱门', type: '公共设施', access: '开放使用', status: 'approved' },
      { name: '凉亭', type: '传送石碑', access: '开放使用', status: 'approved' }
    ],
    pets: [
      {
        name: '雷劈马',
        type: '白马',
        home: '萝卜田旁云杉木小屋 / 一楼楼梯后',
        status: 'approved'
      },
      {
        name: '雷劈马',
        type: '棕马',
        home: '萝卜田旁云杉木小屋 / 一楼楼梯后',
        status: 'approved'
      }
    ]
  },
  {
    player: 'StormMessager',
    houses: [
      { name: 'X', type: '私人房屋', access: '仅批准人员', status: 'approved', private: true },
      {
        name: '后山岩浆世外桃源',
        type: '私人房屋',
        access: '仅批准人员',
        status: 'approved',
        private: true
      },
      {
        name: '半自动萝卜梯田附收集装置',
        type: '公共设施',
        access: '开放使用（农田仅批准人员种植）',
        status: 'approved'
      },
      { name: 'Backrooms', type: '公共仓库', access: '开放使用', status: 'approved' }
    ],
    pets: [
      { name: 'The Lava Storm', type: '赤足兽', home: '后山岩浆世外桃源', status: 'approved' },
      { name: 'The White Thunder', type: '白马', home: 'X 房顶', status: 'approved' },
      { name: 'The Skeleton Thunder', type: '骷髅马', home: 'X 房顶', status: 'approved' },
      { name: 'Big Bear', type: '北极熊', home: 'X 房顶', status: 'approved' },
      { name: 'Second Bear', type: '北极熊', home: 'X 房顶', status: 'approved' },
      { name: 'Anubis', type: '狗', home: 'X 房顶', status: 'approved' },
      { name: 'Wepwawet', type: '狗', home: 'X 房顶', status: 'approved' },
      { name: 'Ra', type: '美西螈', home: '泳池', status: 'approved' },
      { name: 'Nut', type: '美西螈', home: '泳池', status: 'approved' },
      { name: 'Seth', type: '山羊', home: 'X 房顶', status: 'approved' }
    ]
  },
  {
    player: 'Ryan_Fengrh',
    houses: [
      { name: '后山穴居', type: '私人房屋', access: '仅批准人员', status: 'approved', private: true }
    ],
    pets: [{ name: "Ryan's horse", type: '白马', home: '后山茅坑', status: 'approved' }]
  }
]

/** 租借记录：为空时页面展示空状态 */
export const borrows: BorrowRecord[] = []
