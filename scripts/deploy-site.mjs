import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * 官网发布脚本（服务器端构建）。
 *
 * 流程：本地导出源码 → 上传 → 服务器安装依赖并构建 → 重启 systemd 服务。
 * 内容库 CMS_DATA_DIR 独立于源码目录，发布不会覆盖文章与媒体。
 *
 * 用法：
 *   pnpm deploy:site --dry-run   只导出源码包，不连服务器
 *   pnpm deploy:site             真实发布
 *
 * 环境变量：
 *   DEPLOY_HOST       SSH 别名或 user@host，默认 xiaoma
 *   DEPLOY_SRC_DIR    服务器源码目录，默认 /opt/xiaoma-site/src
 *   DEPLOY_REF        要发布的提交，默认 HEAD
 */
const repoRoot = path.resolve(import.meta.dirname, '..');
const deployHost = process.env.DEPLOY_HOST ?? 'xiaoma';
const remoteDir = process.env.DEPLOY_SRC_DIR ?? '/opt/xiaoma-site/src';
const ref = process.env.DEPLOY_REF ?? 'HEAD';
const dryRun = process.argv.includes('--dry-run');

function log(message) {
  console.log(`[${new Date().toISOString()}] [deploy] ${message}`);
}

function run(command, args, options = {}) {
  log(`$ ${command} ${args.join(' ')}`);
  return execFileSync(command, args, { stdio: 'inherit', ...options });
}

function main() {
  const version = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace('T', '-')
    .replace(/\..+$/, '');

  const tarball = path.join(mkdtempSync(path.join(os.tmpdir(), 'xiaoma-site-')), `${version}.tar.gz`);

  log(`导出源码 ${ref} → ${tarball}`);
  run('git', ['archive', '--format=tar.gz', '-o', tarball, ref], { cwd: repoRoot });

  if (dryRun) {
    log('dry-run：已生成源码包，跳过上传与远端构建');
    log(`包路径：${tarball}`);
    return;
  }

  const remoteTarball = `/tmp/xiaoma-site-${version}.tar.gz`;
  log(`上传到 ${deployHost}`);
  run('scp', [tarball, `${deployHost}:${remoteTarball}`]);

  log('服务器安装依赖并构建');
  run('ssh', [
    deployHost,
    [
      `mkdir -p ${remoteDir}`,
      `tar -xzf ${remoteTarball} -C ${remoteDir}`,
      `rm -f ${remoteTarball}`,
      `cd ${remoteDir}`,
      'CI=true pnpm install --frozen-lockfile',
      'pnpm build',
      'sudo systemctl restart xiaoma-site',
      'sudo systemctl --no-pager --lines=0 status xiaoma-site',
    ].join(' && '),
  ]);

  log('发布完成');
  log(`回滚：本地切回上一个提交后重新执行 pnpm deploy:site（DEPLOY_REF=<提交> pnpm deploy:site 也可指定提交）`);
}

main();
