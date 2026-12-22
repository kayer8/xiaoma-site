# 小马名片官网（Next.js）

官网主站 + 新闻动态 + 内容后台，服务端渲染（SSR）。原 Vite 工程保留在 `apps/official-site`，仅作对照，切换完成后可删除。

## 本地开发

```bash
pnpm --filter @card/site-next dev      # http://localhost:3100
```

## 环境变量

| 变量 | 说明 | 默认 |
| --- | --- | --- |
| `CMS_DATA_DIR` | 内容库目录（SQLite + 媒体文件），必须在项目外且持久化 | `~/.xiaoma-cms` |
| `CMS_ADMIN_USERNAME` | 首次启动创建的管理员账号 | `admin` |
| `CMS_ADMIN_PASSWORD` | 首次启动创建的管理员密码 | `Xiaoma@2026` |
| `PORT` | 服务端口 | `3100` |

首次启动只需设置账号密码，之后在后台「账号设置」里修改，环境变量不再生效。

## 目录

```
src/app/            路由：/、/faq、/news、/news/[slug]、/admin、/api/cms/*
src/components/     页面区块（沿用原 Vite 组件）
src/lib/cms/        SQLite 内容层：文章、账号、会话、媒体、HTML 清洗
public/images/      名片与行业配图
```

## 内容后台

`/admin`：登录后可新建/编辑/发布/删除文章，管理媒体库，修改账号密码。`robots.txt` 已禁止抓取 `/admin` 与 `/api`。

## 构建与运行

```bash
pnpm --filter @card/site-next build
pnpm --filter @card/site-next start   # 生产模式，默认 3100
```
