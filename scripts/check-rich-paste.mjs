/** 验证：135 编辑器风格的富文本粘贴后，样式与结构是否保留、危险内容是否剔除。 */
const BASE = process.env.BASE || 'http://localhost:3100';

const richHtml = `
<section style="margin:0 0 16px;padding:12px;background-color:#f5f7ff;border-radius:8px;">
  <h2 style="font-size:20px;color:#1447E6;text-align:center;line-height:1.6;">企业名片怎么选？三个判断标准</h2>
  <p style="font-size:16px;color:#334155;line-height:1.9;text-indent:2em;">很多企业在采购前都会比较<strong style="color:#0f172a;">席位价格</strong>与<strong>管理成本</strong>。</p>
  <ul style="padding-left:1.4em;list-style-type:disc;">
    <li style="margin-bottom:6px;">是否有统一的企业主页</li>
    <li>离职后席位能否回收</li>
  </ul>
  <img src="https://xiaomarun.com/og/og-cover.jpg" alt="示意图" style="width:100%;border-radius:6px;" />
  <script>alert('xss')</script>
  <p onclick="alert(1)">带事件属性的段落</p>
  <div style="position:fixed;top:0;left:0;z-index:9999;">固定定位元素</div>
</section>`;

const login = await fetch(`${BASE}/api/cms/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'Xiaoma@2026' }),
});
const cookie = login.headers.getSetCookie().map((v) => v.split(';')[0]).join('; ');
if (login.status !== 200) {
  console.log('登录失败', login.status);
  process.exit(1);
}

const created = await fetch(`${BASE}/api/cms/articles`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', cookie },
  body: JSON.stringify({
    title: '富文本粘贴验证',
    summary: '验证样式保留与危险内容剔除',
    category: '名片知识',
    status: 'draft',
    html: richHtml,
  }),
});
const article = (await created.json()).article;
const html = article.html;

const checks = [
  ['保留 section 结构', html.includes('<section')],
  ['保留背景色', html.includes('background-color')],
  ['保留字号', html.includes('font-size')],
  ['保留文字颜色', html.includes('color:#')],
  ['保留列表', html.includes('<ul')],
  ['保留图片与内联宽度', html.includes('<img') && html.includes('width:100%')],
  ['剔除 script', !html.includes('<script')],
  ['剔除 onclick', !html.includes('onclick')],
  ['剔除 position/z-index', !html.includes('position:') && !html.includes('z-index')],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
}

await fetch(`${BASE}/api/cms/articles/${article.id}`, { method: 'DELETE', headers: { cookie } });
console.log(`\n${checks.length - failed}/${checks.length} 通过`);
if (failed) process.exitCode = 1;
