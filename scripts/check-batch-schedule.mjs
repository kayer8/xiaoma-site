/** 验证置顶排序、定时发布可见性、批量操作。 */
const BASE = process.env.BASE || 'http://localhost:3100';

const login = await fetch(`${BASE}/api/cms/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'Xiaoma@2026' }),
});
if (login.status !== 200) {
  console.log('登录失败', login.status);
  process.exit(1);
}
const cookie = login.headers.getSetCookie().map((v) => v.split(';')[0]).join('; ');

const create = async (payload) => {
  const response = await fetch(`${BASE}/api/cms/articles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', cookie },
    body: JSON.stringify({ summary: '回归验证', category: '产品动态', html: '<p>内容</p>', ...payload }),
  });
  return (await response.json()).article;
};

const future = new Date(Date.now() + 3 * 86400_000).toISOString();

const normal = await create({ title: '置顶排序验证-普通文章', status: 'published' });
const pinned = await create({ title: '置顶排序验证-置顶文章', status: 'published', pinned: true });
const scheduled = await create({ title: '定时发布验证-未到点', status: 'published', publishAt: future });

const checks = [];

// 1. 置顶排序
const listHtml = await (await fetch(`${BASE}/news`)).text();
const idxPinned = listHtml.indexOf(pinned.slug);
const idxNormal = listHtml.indexOf(normal.slug);
checks.push(['新闻列表包含两篇文章', idxPinned > -1 && idxNormal > -1]);
checks.push(['置顶文章排在普通文章之前', idxPinned > -1 && idxNormal > -1 && idxPinned < idxNormal]);

// 2. 定时文章不可见
checks.push(['定时文章不在新闻列表', !listHtml.includes(scheduled.slug)]);
const scheduledPage = await fetch(`${BASE}/news/${encodeURIComponent(scheduled.slug)}`, { redirect: 'manual' });
checks.push(['定时文章详情不可访问', scheduledPage.status === 404, String(scheduledPage.status)]);
const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
checks.push(['定时文章不在 sitemap', !sitemap.includes(encodeURIComponent(scheduled.slug))]);

// 3. 批量：取消置顶
const unpin = await fetch(`${BASE}/api/cms/articles/batch`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', cookie },
  body: JSON.stringify({ action: 'unpin', ids: [pinned.id] }),
});
checks.push(['批量取消置顶', unpin.status === 200]);

// 4. 批量：转草稿
const toDraft = await fetch(`${BASE}/api/cms/articles/batch`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', cookie },
  body: JSON.stringify({ action: 'draft', ids: [normal.id] }),
});
const afterDraft = await (await fetch(`${BASE}/news`)).text();
checks.push(['批量转草稿后从列表消失', toDraft.status === 200 && !afterDraft.includes(normal.slug)]);

// 5. 批量：发布定时文章（应清空计划，立即上线）
const publish = await fetch(`${BASE}/api/cms/articles/batch`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', cookie },
  body: JSON.stringify({ action: 'publish', ids: [scheduled.id] }),
});
const afterPublish = await (await fetch(`${BASE}/news`)).text();
checks.push(['批量发布后定时文章立即可见', publish.status === 200 && afterPublish.includes(scheduled.slug)]);

// 6. 批量删除
const del = await fetch(`${BASE}/api/cms/articles/batch`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', cookie },
  body: JSON.stringify({ action: 'delete', ids: [normal.id, pinned.id, scheduled.id] }),
});
checks.push(['批量删除', del.status === 200]);

// 7. 未登录被拒
const unauthorized = await fetch(`${BASE}/api/cms/articles/batch`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ action: 'delete', ids: ['x'] }),
});
checks.push(['未登录批量接口被拒', unauthorized.status === 401]);

let failed = 0;
for (const [name, ok, detail] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) failed += 1;
}
console.log(`\n${checks.length - failed}/${checks.length} 通过`);
if (failed) process.exitCode = 1;
