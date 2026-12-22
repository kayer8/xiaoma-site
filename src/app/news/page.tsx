import type { Metadata } from 'next';
import Link from 'next/link';
import { listPublishedArticles, readingMinutesOf } from '@/lib/cms/articles';
import { ARTICLE_CATEGORIES } from '@/lib/cms/types';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 10;

export const metadata: Metadata = {
  title: '新闻动态｜电子名片制作、企业名片管理与营销实战',
  description:
    '小马名片通新闻动态：电子名片制作教程、企业名片管理实践、名片营销与私域运营方法，以及产品更新说明。',
  alternates: { canonical: '/news' },
};

type Search = Promise<{ category?: string; q?: string; page?: string }>;

function formatDate(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' });
}

export default async function NewsListPage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const query = (params.q ?? '').trim().slice(0, 60);
  const requested = params.category ?? '';
  const category = (ARTICLE_CATEGORIES as readonly string[]).includes(requested) ? requested : '';
  const requestedPage = /^\d{1,4}$/.test(params.page ?? '') ? Number(params.page) : 1;

  const all = listPublishedArticles();
  const filtered = all.filter((article) => {
    if (category && article.category !== category) return false;
    if (!query) return true;
    return `${article.title} ${article.summary} ${article.category}`
      .toLowerCase()
      .includes(query.toLowerCase());
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const pageHref = (nextCategory = '', nextPage = 1) => {
    const search = new URLSearchParams();
    if (nextCategory) search.set('category', nextCategory);
    if (query) search.set('q', query);
    if (nextPage > 1) search.set('page', String(nextPage));
    const suffix = search.size ? `?${search}` : '';
    return `/news${suffix}`;
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '小马名片通新闻动态',
    url: 'https://xiaomarun.com/news',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: visible.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `https://xiaomarun.com/news/${encodeURIComponent(article.slug)}`,
        name: article.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <section className="border-b border-slate-200/70 bg-gradient-to-b from-[#F5F8FF] via-white to-white">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16">
          <nav className="text-xs text-slate-500" aria-label="面包屑">
            <Link href="/" className="hover:text-[#1447E6]">
              首页
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-slate-700">新闻动态</span>
          </nav>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            名片怎么用才有效？电子名片的制作、管理与营销实践
          </h1>
          <p className="mt-3 max-w-[760px] text-base leading-[1.75] text-slate-600">
            这里分享电子名片制作教程、企业名片管理经验与名片营销方法，帮助个人与团队把名片用成获客工具。
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label="文章分类">
              {['全部', ...ARTICLE_CATEGORIES].map((item) => {
                const value = item === '全部' ? '' : item;
                const active = (category || '全部') === item;
                return (
                  <Link
                    key={item}
                    href={pageHref(value)}
                    className={`rounded-md px-3 py-1.5 transition-colors ${
                      active
                        ? 'bg-[#1447E6] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item}
                  </Link>
                );
              })}
            </nav>
            <span className="text-xs text-slate-500">共 {filtered.length} 篇文章</span>
          </div>

          <form
            action="/news"
            method="get"
            role="search"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {category ? <input type="hidden" name="category" value={category} /> : null}
            <label htmlFor="news-search" className="sr-only">
              搜索文章
            </label>
            <input
              id="news-search"
              name="q"
              type="search"
              defaultValue={query}
              maxLength={60}
              placeholder="搜索文章，例如：名片制作、企业名片、二维码"
              className="w-full max-w-[420px] rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1447E6] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#1447E6] px-4 py-2 text-sm font-medium text-white hover:bg-[#1039B8]"
            >
              搜索
            </button>
            {query ? (
              <Link
                href={category ? `/news?category=${encodeURIComponent(category)}` : '/news'}
                className="text-xs text-slate-500 hover:text-[#1447E6]"
              >
                清除搜索
              </Link>
            ) : null}
          </form>

          {visible.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-base text-slate-600">暂时没有找到相关文章</p>
              <Link href="/news" className="mt-4 inline-block text-sm text-[#1447E6]">
                查看全部文章
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {visible.map((article) => (
                <article
                  key={article.id}
                  className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-[110px_1fr_180px] sm:gap-6"
                >
                  <time
                    dateTime={article.publishedAt}
                    className="text-sm text-slate-500 sm:pt-1"
                  >
                    {formatDate(article.publishedAt)}
                  </time>

                  <div>
                    <h2 className="text-lg font-semibold leading-snug text-slate-900">
                      <Link
                        href={`/news/${encodeURIComponent(article.slug)}`}
                        className="transition-colors hover:text-[#1447E6]"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {article.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span>{article.category}</span>
                      <span>{readingMinutesOf(article.html)} 分钟阅读</span>
                      <Link
                        href={`/news/${encodeURIComponent(article.slug)}`}
                        className="text-[#1447E6] hover:underline"
                      >
                        查看更多
                      </Link>
                    </div>
                  </div>

                  {article.cover ? (
                    <Link
                      href={`/news/${encodeURIComponent(article.slug)}`}
                      className="hidden sm:block"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      {/* 缩略图仅作视觉补充，标题链接才是主要入口 */}
                      <img
                        src={article.cover}
                        alt=""
                        width={180}
                        height={112}
                        loading="lazy"
                        className="h-[112px] w-[180px] rounded-lg object-cover"
                      />
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="mt-10 flex items-center justify-center gap-2 text-sm" aria-label="分页">
              {page > 1 && (
                <Link href={pageHref(category, page - 1)} className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-600 hover:border-[#1447E6] hover:text-[#1447E6]">
                  上一页
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => (
                <Link
                  key={item}
                  href={pageHref(category, item)}
                  aria-current={page === item ? 'page' : undefined}
                  className={`rounded-md px-3 py-1.5 ${
                    page === item
                      ? 'bg-[#1447E6] text-white'
                      : 'border border-slate-300 text-slate-600 hover:border-[#1447E6] hover:text-[#1447E6]'
                  }`}
                >
                  {item}
                </Link>
              ))}
              {page < totalPages && (
                <Link href={pageHref(category, page + 1)} className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-600 hover:border-[#1447E6] hover:text-[#1447E6]">
                  下一页
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
