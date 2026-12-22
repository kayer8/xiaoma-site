import 'server-only';

const SITE = 'https://xiaomarun.com';

/**
 * 文章发布后主动推送百度，加快收录。
 * 未配置 BAIDU_PUSH_TOKEN 时静默跳过，失败也不影响发布结果。
 */
export function pushArticleToBaidu(slug: string): void {
  const token = process.env.BAIDU_PUSH_TOKEN;
  if (!token) return;

  const url = `${SITE}/news/${encodeURIComponent(slug)}`;
  void fetch(
    `http://data.zz.baidu.com/urls?site=${encodeURIComponent(SITE)}&token=${token}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: url,
    },
  ).catch(() => {
    // 推送失败不影响发文章，下次可用 scripts/baidu-push.mjs 批量补推
  });
}
