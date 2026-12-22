/** 验证拼音地址生成：中文标题、手填中文地址、手填英文地址三种情况。 */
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

async function create(payload) {
  const response = await fetch(`${BASE}/api/cms/articles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', cookie },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  return data.article;
}

const cases = [
  { title: '电子名片怎么制作？三步完成', slug: '', expect: /^[\x20-\x7E]+$/ },
  { title: '企业名片管理指南', slug: '企业名片管理', expect: /^[\x20-\x7E]+$/ },
  { title: 'Custom English Slug', slug: 'custom-english-slug', expect: /^custom-english-slug$/ },
];

let failed = 0;
for (const item of cases) {
  const article = await create({
    ...item,
    summary: '地址生成验证',
    category: '名片知识',
    status: 'draft',
    html: '<p>内容</p>',
  });
  const ok = item.expect.test(article.slug);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${item.title} → ${article.slug}`);
  if (!ok) failed += 1;
  await fetch(`${BASE}/api/cms/articles/${article.id}`, { method: 'DELETE', headers: { cookie } });
}

// 抽查：新地址能否直接访问（发布一篇再访问）
const live = await create({
  title: '拼音地址访问验证',
  summary: '验证拼音地址可访问',
  category: '名片知识',
  status: 'published',
  html: '<h2>小标题</h2><p>正文</p>',
});
const page = await fetch(`${BASE}/news/${encodeURIComponent(live.slug)}`);
console.log(`${page.status === 200 ? 'PASS' : 'FAIL'}  拼音地址可访问 /news/${live.slug}（${page.status}）`);
if (page.status !== 200) failed += 1;
await fetch(`${BASE}/api/cms/articles/${live.id}`, { method: 'DELETE', headers: { cookie } });

console.log(`\n失败 ${failed} 项`);
if (failed) process.exitCode = 1;
