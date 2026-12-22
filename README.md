# 小马名片通官网（Next.js）

官网主站 + 新闻动态 + 内容后台，服务端渲染（SSR）。独立仓库，原 monorepo 里的官网目录已迁出。

## 本地开发

```bash
pnpm install
pnpm dev              # http://localhost:3100
```

需要 Node 22、pnpm 10（`packageManager` 已声明版本）。

## 环境变量

复制 `.env.example` 为 `.env.local` 按需修改：

| 变量 | 说明 | 默认 |
| --- | --- | --- |
| `CMS_DATA_DIR` | 内容库目录（SQLite + 媒体文件），必须在项目和构建目录之外且持久化 | `~/.xiaoma-cms` |
| `CMS_ADMIN_USERNAME` | 首次启动创建的管理员账号 | `admin` |
| `CMS_ADMIN_PASSWORD` | 首次启动创建的管理员密码 | 无（必须设置） |
| `PORT` | 服务端口 | `3100` |

首次启动后，账号密码以数据库为准，在后台「账号设置」里修改，环境变量不再生效。

## 目录

```
src/app/            路由：/、/faq、/news、/news/[slug]、/admin、/api/cms/*
src/app/sitemap.ts  sitemap 动态生成；robots.ts / llms.txt 同理
src/components/     页面区块与后台编辑器
src/lib/cms/        SQLite 内容层：文章、账号、会话、媒体、HTML 清洗
public/             图片、字体图标与 OG 资源
deploy/             部署说明、Nginx 参考配置、systemd 单元
scripts/            发布脚本、SEO 推送与回归脚本
```

## 内容后台

`/admin`：登录后可新建/编辑/发布/删除文章，置顶、定时发布、批量操作，上传封面与正文图片，修改账号密码。
`robots.txt` 已禁止抓取 `/admin` 与 `/api`。

文章地址自动生成拼音 slug；修改文章地址会自动 301 到新地址。

## 构建与运行

```bash
pnpm build
pnpm start            # 生产模式，默认 3100
```

## 部署

```bash
pnpm deploy:site --dry-run   # 只导出源码包，检查流程
pnpm deploy:site        # 上传源码 → 服务器构建 → 重启 systemd
```

部署细节、服务器信息和回滚步骤见 [deploy/README.md](deploy/README.md)。
