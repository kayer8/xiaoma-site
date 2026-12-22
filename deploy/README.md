# 部署说明（Next.js 官网）

当前线上状态：`xiaomarun.com` 已由 Next.js SSR 站点提供服务，旧静态站保留在服务器上可随时回滚。

## 服务器事实

| 项 | 值 |
| --- | --- |
| 主机 | 122.51.119.164（腾讯云，Ubuntu 24.04 LTS，4C4G，40GB） |
| SSH | `ssh xiaoma`（用户 `ubuntu`，密钥 `~/.ssh/xiaoma-deploy`，免密 sudo） |
| 源码 | `/opt/xiaoma-site/src`（git archive 导出后覆盖） |
| 运行时 | Node 22.15.0 装在 `/opt/node22`，`/usr/local/bin` 下软链 node/npm/pnpm |
| 服务 | systemd `xiaoma-site.service`，监听 `127.0.0.1:3302` |
| 环境变量 | `/etc/xiaoma-site.env`（权限 600，含 CMS 数据目录与初始管理员） |
| 内容库 | `/opt/xiaoma-cms`（SQLite + media，**发布时不覆盖**） |
| 日志 | `/opt/xiaoma-site/logs/site.log`、`site.error.log` |
| Nginx | 站点块在 `/etc/nginx/conf.d/xiaoma-domains.conf`（含 admin/api/staging），`xiaomarun.com` 段已改为反代 3302，并已开 HTTP/2、gzip、图片 30 天缓存与 `www` 301 |
| 旧站 | `/opt/official-site/current`（静态 SPA，保留未删） |

> `apps/site-next/deploy/nginx-site.conf` 只包含官网 apex/www 段，是参考配置；线上实际生效的是合并后的 `xiaoma-domains.conf`，不要用前者整文件覆盖后者，否则会丢掉 admin/api/staging 站点。

## 发布新版本

```bash
# 本地
cd <repo> && git archive --format=tar.gz -o /tmp/src.tgz HEAD
scp /tmp/src.tgz xiaoma:/tmp/
ssh xiaoma 'tar -xzf /tmp/src.tgz -C /opt/xiaoma-site/src && cd /opt/xiaoma-site/src \
  && pnpm install --filter @card/site-next... \
  && NODE_OPTIONS=--max-old-space-size=1536 pnpm --filter @card/site-next build \
  && sudo systemctl restart xiaoma-site'
```

首次在新机器部署时还需要：安装 Node（`/opt/node22`）、全局装 pnpm、创建 `/opt/xiaoma-cms`、写入 `/etc/xiaoma-site.env`、安装 systemd 单元、替换 Nginx 站点块。

## 回滚

**代码回滚**（服务层面）：

```bash
ssh xiaoma 'cd /opt/xiaoma-site/src && git checkout <上一个提交> \
  && pnpm --filter @card/site-next build && sudo systemctl restart xiaoma-site'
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
- 磁盘目前约 82%（Docker 占 33G），构建产物约 500MB，剩余 7G 够用但不宜再堆积旧版本。
- `/_next/static/` 由 Nginx 直接命中磁盘目录，其余请求走 Node。
- `node:sqlite` 是 Node 22 的实验特性，升级 Node 前需要复测。
