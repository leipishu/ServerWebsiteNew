# Leipishu 服务器官网

Minecraft 1.20.1 服务器（Leipishu SMP）的官方站点：服务器准则、公告、备案、教程、常见错误排查、机器列表与图片集。

技术栈：**Vue 3 + TypeScript + Vite + pnpm**。纯静态站点，无后端、无统计脚本、无第三方运行时依赖。

## 快速开始

```bash
pnpm install
pnpm dev        # http://127.0.0.1:5173
pnpm build      # 类型检查 + 产出 dist/
pnpm preview    # 预览构建结果
```

要求 Node.js 20+ 与 pnpm 10+。

## 目录结构

```
├── build/
│   ├── vite-plugin-markdown.ts   # .md → Vue 数据模块的构建插件
│   └── search-index.ts           # 构建期生成站内搜索索引
├── src/
│   ├── components/               # 布局、方块图标、3D 草方块、目录等
│   ├── composables/useTheme.ts   # 深浅色主题
│   ├── config/                   # 站点信息、导航、备案数据、教程索引
│   ├── content/                  # 所有 Markdown 正文
│   ├── directives/reveal.ts      # 滚动揭示指令
│   ├── router/                   # vue-router 路由与滚动行为
│   ├── styles/                   # 设计令牌、基础层、文档排版
│   ├── types/
│   └── views/                    # 页面
├── legacy/                       # 旧版 VitePress 站点归档（不参与构建）
└── public/                       # 静态资源
```

## 内容维护

### 1. 改文档

所有正文都在 `src/content/`，直接编辑 Markdown 即可，无需改组件：

| 文件 | 页面 |
| --- | --- |
| `rules.md` | 服务器准则 `/rules` |
| `notices.md` | 服务器公告 `/notices` |
| `machines.md` | 服务器机器 `/machines` |
| `troubleshooting.md` | 常见错误 `/troubleshooting` |
| `records.md` | 备案页的说明部分 `/records` |
| `records-borrows.md` | 备案页「租借记录」标签页的说明 |
| `tutorials/index.md` | 教程页导语 `/tutorials` |
| `tutorials/<slug>.md` | 具体教程 `/tutorials/<slug>` |

支持的语法：GFM 表格、代码高亮、标题锚点与自动目录，以及以下容器：

```markdown
::: tip 提示
提示内容
:::

::: info 说明
:::

::: warning 注意
:::

::: danger 警告
:::

::: details 展开标题
折叠内容
:::
```

在 frontmatter 里写 `cards: true`，页面中每个 `###` 小节会被包成一张卡片（公告、机器、错误排查即用此方式）。

### 2. 加备案条目

编辑 `src/config/records.ts`，在对应玩家的 `houses` / `pets` 数组里追加对象即可，页面自动分组渲染：

```ts
{ name: '刷石机', type: '红石建筑', access: '开放使用', status: 'approved' }
```

`status` 可选 `approved` / `pending` / `error` / `failed`。租借记录追加到 `borrows` 数组。
改完记得同步 `src/config/site.ts` 中的 `recordsUpdated`。

### 3. 加教程

1. 新建 `src/content/tutorials/<slug>.md`；
2. 在 `src/config/tutorials.ts` 里把对应条目的 `ready` 设为 `true`。

### 4. 改服务器信息

`src/config/site.ts` 集中存放地址、版本、加载器、种子、状态、外链等；导航在 `src/config/navigation.ts`，首页卡片在 `src/config/home.ts`。

## 站内搜索

搜索索引在构建期由 `build/search-index.ts` 生成：把每份 Markdown 按 `##` / `###` 切成小节、去掉格式后产出 `virtual:search-index`，前端只做本地匹配，没有后端和第三方服务。

- 顶部「搜索」按钮，或直接按 `/`、`Ctrl/⌘ + K` 打开
- 结果按标题命中权重排序，回车跳转到对应小节锚点

## 设计约定

- 参考 Minecraft 官方站的深色块状语言：直角、2px 描边、硬投影、像素字体（Silkscreen）用于拉丁字母与数字，中文回退系统黑体。
- 动画统一使用 `steps()` 缓动，模拟逐帧的“方块弹出”，并遵守 `prefers-reduced-motion`。
- 深浅双色通过 `<html data-theme>` 切换，首屏内联脚本避免闪烁。
- 颜色全部走 `src/styles/tokens.css` 的 CSS 变量，新增配色请同时补齐两套主题。

## 部署

`vercel.json` 已配置 SPA 重写与静态资源长缓存，Vercel 导入仓库即可；任意静态托管亦可，只需把未命中的路径回退到 `index.html`。

## 素材说明

- `public/blocks/`：Minecraft 1.20.1 原版方块贴图（取自 [minecraft-assets](https://github.com/InventivetalentDev/minecraft-assets)），仅用于方块辨识，版权归 Mojang Studios。
- `public/gallery/`：服务器实机截图压缩版，版权归截图作者。
- `public/lpsmp-logo.png`、`public/server-icon.png`、`public/favicon.ico`：服务器标识。
- 字体 Silkscreen 依 SIL Open Font License 1.1 分发。

## 许可

站点代码以 [MIT](./LICENSE) 协议开源；上述游戏素材不在 MIT 授权范围内。

本站为玩家自建站点，与 Mojang Studios / Microsoft 无隶属关系；Minecraft 为其注册商标。
