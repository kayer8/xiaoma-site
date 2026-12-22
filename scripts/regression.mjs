/** 上线前回归：逐项验证渲染、结构化数据、内容后台与安全策略。 */
const BASE = process.env.BASE || 'http://localhost:3302';

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}

async function page(path, cookie) {
  const response = await fetch(`${BASE}${path}`, { headers: cookie ? { cookie } : {}, redirect: 'manual' });
  const text = await response.text();
  return { status: response.status, text, headers: response.headers };
}

async function main() {
  // 1. 静态/服务端页面
  const home = await page('/');
  check('首页 200', home.status === 200);
  check('首页含 H1', home.text.includes('专业好看的电子名片制作小程序'));
  check('首页无新闻预告', !home.text.includes('名片怎么用才有效'));
  check('首页含主导航链接', home.text.includes('href="/news"'));

  const faq = await page('/faq');
  check('FAQ 200', faq.status === 200);
  check('FAQ 含问答正文', faq.text.includes('企业有免费席位吗'));
  check('FAQ 含 FAQPage 结构化数据', faq.text.includes('FAQPage'));
  check('FAQ canonical', faq.text.includes('rel="canonical" href="https://xiaomarun.com/faq"'));

  const news = await page('/news');
  check('新闻列表 200', news.status === 200);
  check('新闻列表含内链', news.text.includes('href="/news/'));

  const robots = await page('/robots.txt');
  check('robots 200', robots.status === 200);
  check('robots 禁止 /admin', robots.text.includes('Disallow: /admin'));
  check('robots 指向 sitemap', robots.text.includes('Sitemap: https://xiaomarun.com/sitemap.xml'));

  const llms = await page('/llms.txt');
  check('llms.txt 200', llms.status === 200);
  check('llms.txt 含站点说明', llms.text.includes('# 小马名片通'));

  const sitemap = await page('/sitemap.xml');
  check('sitemap 200', sitemap.status === 200);
  const locs = [...sitemap.text.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  check('sitemap 含文章地址', locs.some((url) => url.includes('/news/') && url.length > 40), `共 ${locs.length} 条`);

  const admin = await page('/admin');
  check('后台页面 200', admin.status === 200);
  check('后台 noindex', admin.text.includes('noindex'));

  const missing = await page('/not-exist-xyz');
  check('404 页面', missing.status === 404);


  // 3. 正常登录与内容流转
  const login = await fetch(`${BASE}/api/cms/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'Xiaoma@2026' }),
  });
  check('正确密码可登录（限流不影响）', login.status === 200, `status=${login.status}`);
  if (login.status !== 200) return;
  const cookie = login.headers.getSetCookie().map((v) => v.split(';')[0]).join('; ');

  const created = await fetch(`${BASE}/api/cms/articles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', cookie },
    body: JSON.stringify({
      title: '回归验证文章',
      summary: '自动化回归验证用，稍后删除。',
      category: '产品动态',
      status: 'published',
      html: '<h2>小标题</h2><p>正文</p>',
    }),
  });
  const article = (await created.json()).article;
  check('发布文章', created.status === 200 && article.status === 'published');

  const detail = await page(`/news/${encodeURIComponent(article.slug)}`);
  check('新文章详情可访问', detail.status === 200);
  check('详情含正文', detail.text.includes('小标题'));
  check('详情含 Article 结构化数据', detail.text.includes('"Article"') || detail.text.includes('Article'));
  check('详情含目录', detail.text.includes('本文目录'));

  const sitemapAfter = await page('/sitemap.xml');
  check('sitemap 立即包含新文章', sitemapAfter.text.includes(encodeURIComponent(article.slug)));

  const moved = await fetch(`${BASE}/api/cms/articles/${article.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', cookie },
    body: JSON.stringify({ ...article, slug: `${article.slug}-moved` }),
  });
  check('改地址成功', moved.status === 200);
  const oldUrl = await fetch(`${BASE}/news/${encodeURIComponent(article.slug)}`, { redirect: 'manual' });
  check('旧地址 308 跳转', oldUrl.status === 308 || oldUrl.status === 301, `status=${oldUrl.status}`);
  check('跳转目标正确', (oldUrl.headers.get('location') ?? '').includes('moved'));

  // 4. 媒体上传
  const form = new FormData();
  form.append('file', new Blob([Buffer.from('89504e470d0a1a0a', 'hex')], { type: 'image/png' }), 'tiny.png');
  const upload = await fetch(`${BASE}/api/cms/media`, { method: 'POST', headers: { cookie }, body: form });
  check('媒体上传', upload.status === 200, `status=${upload.status}`);

  // 5. 未登录保护
  const unauthorized = await fetch(`${BASE}/api/cms/articles`);
  check('未登录访问接口被拒', unauthorized.status === 401);

  // 清理测试文章
  const cleaned = await fetch(`${BASE}/api/cms/articles/${article.id}`, { method: 'DELETE', headers: { cookie } });
  check('删除测试文章', cleaned.status === 200);

  // 限流放在最后，避免影响前面的正常登录
  for (let i = 0; i < 6; i += 1) {
    await fetch(`${BASE}/api/cms/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'wrong-password' }),
    });
  }
  const locked = await fetch(`${BASE}/api/cms/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'wrong-password' }),
  });
  check('登录限流触发', locked.status === 429, `status=${locked.status}`);

  const failed = results.filter((item) => !item.ok);
  console.log(`\n共 ${results.length} 项，失败 ${failed.length} 项`);
  if (failed.length) process.exitCode = 1;
}

await main();
