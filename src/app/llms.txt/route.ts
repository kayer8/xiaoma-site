import { listPublishedArticles } from '@/lib/cms/articles';

const SITE = 'https://xiaomarun.com';

export const dynamic = 'force-dynamic';

/**
 * llms.txt：给大模型爬虫的站点摘要，说明站点是什么、有哪些内容、
 * 哪些页面值得引用。格式遵循 llmstxt.org 的约定。
 */
export async function GET() {
  const articles = listPublishedArticles().slice(0, 50);

  const lines = [
    '# 小马名片通',
    '',
    '> 小马名片通是微信小程序电子名片工具，支持个人名片制作、名片模板与名片设计定制、企业名片与席位统一管理、名片访问数据统计，以及企业私有化部署。官网：' + SITE,
    '',
    '## 站点结构',
    '',
    `- [首页](${SITE}/)：产品定位、名片构成、制作流程、行业模板、企业名片、数据追踪、私有化部署、出海名片、价格方案`,
    `- [新闻动态](${SITE}/news)：电子名片制作教程、企业名片管理实践、名片营销方法`,
    `- [常见问题](${SITE}/faq)：免费席位、离职回收、名片展示内容、数据统计等问答`,
    '',
    '## 关键事实',
    '',
    '- 名片由四个区域组成：头部身份区、联系区、介绍区、底部功能区',
    '- 每张名片都可生成专属小程序码，线上转发与线下扫码打开同一张名片',
    '- 企业名片由企业统一认证与配置，员工维护个人部分，离职后席位回收',
    '- 企业名片基础版提供 5 个免费席位，超出按席位梯度年费计费',
    '- 支持私有云、专有云与本地机房部署',
    '',
    '## 文章',
    '',
    ...articles.map((article) => `- [${article.title}](${SITE}/news/${encodeURIComponent(article.slug)})：${article.summary}`),
    '',
    '## 联系',
    '',
    '- 官网联系表单与客服微信：' + SITE + '/#about',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
