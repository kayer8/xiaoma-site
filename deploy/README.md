# 部署说明（Next.js 官网）

当前线上状态：`xiaomarun.com` 由 Next.js SSR 站点提供服务，旧静态站保留在服务器上可随时回滚。

## 服务器事实

| 项 | 值 |
| --- | --- |
| 主机 | 122.51.119.164（腾讯云，Ubuntu 24.04 LTS，4C4G，40GB） |
| SSH | `ssh xiaoma`（用户 `ubuntu`，密钥 `~/.ssh/xiaoma-deploy`，免密 sudo） |
| 源码 | `/opt/xiaoma-site/src`（git archive 导出后覆盖） |
| 运行时 | Node 22.15.0 装在 `/opt/node22`，`/usr/local/bin` 下软链 node/npm/pnpm |
| 服务 | systemd `xiaoma-site.service`，工作目录 `/opt/xiaoma-site/src`，监听 `127.0.0.1:3302` |
| 环境变量 | `/etc/xiaoma-site.env`（权限 600，含 CMS 数据目录与初始管理员） |
| 内容库 | `/opt/xiaoma-cms`（SQLite + media，**发布时不覆盖**） |
| 日志 | `/opt/xiaoma-site/logs/site.log`、`site.error.log` |
| Nginx | 站点块在 `/etc/nginx/conf.d/xiaoma-domains.conf`（含 admin/api/staging），`xiaomarun.com` 段反代 3302 |
| 旧站 | `/opt/official-site/current`（静态 SPA，保留未删） |

> `deploy/nginx-site.conf` 只包含官网 apex/www 段，是参考配置；线上实际生效的是合并后的 `xiaoma-domains.conf`，不要用前者整文件覆盖后者，否则会丢掉 admin/api/staging 站点。
>
> 2026-12-22：官网独立成仓库时，服务器上的工作目录已从 `/opt/xiaoma-site/src/apps/site-next` 改为 `/opt/xiaoma-site/src`，Nginx 的 `/_next/static/` 与 `public/` 路径同步调整。

## 发布新版本

推荐用脚本（本地仓库根目录）：

```bash
pnpm deploy:site --dry-run   # 只导出源码包，检查流程
pnpm deploy:site        # 上传源码 → 服务器安装依赖并构建 → 重启 systemd
```

等价的手工步骤：

```bash
git archive --format=tar.gz -o /tmp/src.tgz HEAD
scp /tmp/src.tgz xiaoma:/tmp/
ssh xiaoma 'tar -xzf /tmp/src.tgz -C /opt/xiaoma-site/src && rm -f /tmp/src.tgz \
  && cd /opt/xiaoma-site/src \
  && pnpm install --frozen-lockfile \
  && pnpm build \
  && sudo systemctl restart xiaoma-site'
```

首次在新机器部署时还需要：安装 Node（`/opt/node22`）、全局装 pnpm、创建 `/opt/xiaoma-cms`、写入 `/etc/xiaoma-site.env`、安装 systemd 单元（`deploy/xiaoma-site.service`）、把官网段合并进 Nginx 配置。

## 回滚

**代码回滚**（发布上一个提交）：

```bash
DEPLOY_REF=<上一个提交> pnpm deploy:site
```

**切回旧静态站**（整站回滚，秒级）：

```bash
ssh xiaoma 'sudo cp /etc/nginx/conf.d/xiaoma-domains.conf.bak-20261210-134318 \
  /etc/nginx/conf.d/xiaoma-domains.conf && sudo nginx -t && sudo nginx -s reload'
```

## 管理员账号

初始账号写在 `/etc/xiaoma-site.env`（`CMS_ADMIN_USERNAME` / `CMS_ADMIN_PASSWORD`），只在内容库为空时创建一次。
登录 `https://xiaomarun.com/admin` 后请在「账号设置」里改密码，改完环境变量就不再影响登录。

## 注意事项

- `CMS_DATA_DIR` 必须在 `/opt/xiaoma-site/src` 之外，否则发布覆盖源码时会丢内容。
- 服务器磁盘目前约 29%（Docker 迁移后空间已释放）。
- `/_next/static/` 与 `public/` 下的图片由 Nginx 直接命中磁盘目录，其余请求走 Node。
- `node:sqlite` 是 Node 22 的实验特性，升级 Node 前需要复测。
- 旧版 Vite 发布脚本已不在本仓库中；如需发布旧静态站，请回旧 monorepo 并使用其中的 legacy 流程。
