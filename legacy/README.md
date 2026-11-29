# legacy —— 旧版 VitePress 站点归档

本目录保存重写前的完整站点源码与构建产物，**仅作历史留存，不参与构建**。

新版站点（Vue 3 + TypeScript + Vite）位于仓库根目录。

## 目录说明

| 路径 | 说明 |
| --- | --- |
| `index.md` | 旧版首页（VitePress home layout） |
| `rules.md` / `notices.md` / `machine_list.md` / `troubleshooting.md` | 旧版文档页面 |
| `records/` | 旧版备案与租借记录页面 |
| `tutorials/` | 旧版教程页面 |
| `.vitepress/` | 旧版 VitePress 配置、自定义主题与历史构建产物 |
| `public/img/` | 旧版自建图片集（现已改用独立图床页面） |
| `package.json` / `package-lock.json` | 旧版依赖清单（npm） |
| `vercel.json` | 旧版部署重写规则 |

## 迁移说明

新版内容已逐字迁移至 `src/content/`，并做了如下结构性调整：

- 备案表格由 Markdown 手写表格改为 `src/config/records.ts` 配置驱动，因此旧页面中的「报告格式 / 示例代码」章节已不再需要。
- 图片集改为外链 `https://www.leipishu.com/gallery/minecraft`。
- 旧版 `::: warning` / `::: tip` / `::: info` / `::: details` 容器语法在新版中继续支持。
