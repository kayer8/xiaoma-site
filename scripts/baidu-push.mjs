/**
 * 百度主动推送：把 sitemap 里的地址提交给百度搜索资源平台。
 *
 * 用法：
 *   BAIDU_PUSH_TOKEN=xxx node scripts/baidu-push.mjs
 *   BAIDU_PUSH_TOKEN=xxx node scripts/baidu-push.mjs --dry-run
 *
 * 站点与 token 也可用 BAIDU_SITE / BAIDU_PUSH_TOKEN 覆盖。
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** 从 .env.local / .env 读取配置，方便本地直接跑脚本而不必每次导出环境变量。 */
function loadEnvFile() {
  for (const name of ['.env.local', '.env']) {
    const file = path.join(import.meta.dirname, '..', name);
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key]) continue;
      process.env[key] = rawValue.replace(/^["']|["']$/g, '');
    }
  }
}

loadEnvFile();

const SITE = process.env.BAIDU_SITE || 'https://xiaomarun.com';
const TOKEN = process.env.BAIDU_PUSH_TOKEN || '';
const dryRun = process.argv.includes('--dry-run');

async function collectUrls() {
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap 读取失败：${response.status}`);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    match[1].replaceAll('&amp;', '&'),
  );
  if (urls.length === 0) {
    throw new Error('sitemap 中没有解析到地址，请确认站点返回的是 XML 而不是 HTML 兜底页');
  }
  return [...new Set(urls)];
}

async function main() {
  const urls = await collectUrls();
  console.log(`sitemap 共 ${urls.length} 条地址`);
  urls.slice(0, 10).forEach((url) => console.log('  ', url));

  if (dryRun) {
    console.log('dry-run：不提交');
    return;
  }
  if (!TOKEN) {
    console.error('缺少 BAIDU_PUSH_TOKEN，未提交');
    process.exitCode = 1;
    return;
  }

  const response = await fetch(
    `http://data.zz.baidu.com/urls?site=${encodeURIComponent(SITE)}&token=${TOKEN}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: urls.join('\n'),
    },
  );
  console.log('百度返回', response.status, await response.text());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
