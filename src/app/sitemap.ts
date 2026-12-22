import type { MetadataRoute } from 'next';
import { listPublishedArticles } from '@/lib/cms/articles';

const SITE = 'https://xiaomarun.com';

// 文章随时可能发布，sitemap 必须按请求生成，否则新文章不会出现。
export const dynamic = 'force-dynamic';

/** 站点地图：静态页面 + 已发布文章。 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/news`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = listPublishedArticles().map((article) => ({
    url: `${SITE}/news/${encodeURIComponent(article.slug)}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
