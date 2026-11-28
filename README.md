# ❄️ 雪花公益站 Wiki（VuePress Theme Hope）

雪花公益站（`https://api.209422.xyz`）的新手保姆级文档站，采用与 `trss.me` 同款的 **VuePress 2 + VuePress Theme Hope** 搭建，支持中文全文搜索、暗黑模式与 GitHub Actions 自动部署到 Cloudflare Pages。

- **线上访问地址**：https://snowflake-wiki.pages.dev/

## 目录结构

```text
.
├─ .github/workflows/deploy-cloudflare-pages.yml  # GitHub Actions 自动部署到 Cloudflare Pages
├─ 雪花公益站新手使用指南.md                      # 单篇整合版 Markdown（可直接发群/公告）
├─ package.json                                   # 文档站依赖与脚本
└─ docs/                                          # VuePress Theme Hope 文档站源码
   ├─ README.md                                   # Wiki 首页
   ├─ .vuepress/
   │  ├─ config.ts                                # 站点基础配置
   │  ├─ theme.ts                                 # VuePress Theme Hope 主题与搜索配置
   │  ├─ navbar.ts                                # 顶部导航栏
   │  ├─ sidebar.ts                               # 左侧目录树
   │  ├─ styles/palette.scss                      # 冰蓝主题色
   │  └─ public/logo.svg                          # 雪花站点图标
   └─ guide/
      ├─ README.md                                # 30 秒看懂雪花公益站
      ├─ rules.md                                 # 站内规则与账号说明
      ├─ get-key.md                               # 创建 API 密钥与获取三要素
      ├─ workbuddy.md                             # WorkBuddy 配置教程 + 通用填法
      ├─ cc-switch.md                             # CC Switch 配置教程
      ├─ magpie.md                                # Magpie 配置教程
      └─ faq.md                                   # 常见报错与问题排查
```

## 本地预览与构建

```bash
npm install
npm run docs:dev    # 本地开发预览
npm run docs:build  # 构建静态产物至 docs/.vuepress/dist
```

## GitHub Actions 自动部署到 Cloudflare Pages

在 GitHub 仓库 **Settings → Secrets and variables → Actions** 中配置以下 2 个 Secret 后，每次推送到 `main` 分支都会自动构建并发布到 `https://snowflake-wiki.pages.dev`：

- `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 控制台账户 ID
- `CLOUDFLARE_API_TOKEN`：拥有 `Account → Cloudflare Pages → Edit` 权限的 API Token
