import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  articleHref,
  findPublishedArticle,
  findRedirect,
  htmlHeadings,
  listPublishedArticles,
  readingMinutesOf,
  withHeadingIds,
} from '@/lib/cms/articles';
import { normalizeRequestSlug } from '@/lib/cms/slug';

export const dynamic = 'force-dynamic';

const SITE = 'https://xiaomarun.com';

type Params = Promise<{ slug: string }>;

function formatDate(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' });
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const slug = normalizeRequestSlug((await params).slug);
  const article = findPublishedArticle(slug);
  if (!article) {
    return { title: '文章未找到', robots: { index: false, follow: false } };
  }

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.summary;
  const modifiedAt =
    article.publishedAt && article.updatedAt < article.publishedAt
      ? article.publishedAt
      : article.updatedAt;

  return {
    title,
    description,
    alternates: { canonical: `/news/${encodeURIComponent(article.slug)}` },
    openGraph: {
      type: 'article',
      title,
      description,
      url: `${SITE}/news/${encodeURIComponent(article.slug)}`,
      publishedTime: article.publishedAt,
      modifiedTime: modifiedAt,
      authors: [article.author],
      images: [
        article.cover
          ? { url: article.cover, alt: article.title }
          : { url: '/og/og-cover-opt.jpg', width: 1376, height: 768, alt: article.title },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [article.cover || '/og/og-cover-opt.jpg'],
    },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const slug = normalizeRequestSlug((await params).slug);
  const article = findPublishedArticle(slug);
  if (!article) {
    // 后台改过地址的文章，旧地址 301 到新地址。
    const target = findRedirect(slug);
    if (target) permanentRedirect(`/news/${encodeURIComponent(target)}`);
    notFound();
  }

  const url = `${SITE}/news/${encodeURIComponent(article.slug)}`;
  const contentHtml = withHeadingIds(article.html);
  const headings = htmlHeadings(contentHtml);
  const modifiedAt =
    article.publishedAt && article.updatedAt < article.publishedAt
      ? article.publishedAt
      : article.updatedAt;
  const related = listPublishedArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: '新闻动态', item: `${SITE}/news` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      },
      {
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        datePublished: article.publishedAt,
        dateModified: modifiedAt,
        author: { '@type': 'Organization', name: article.author },
        publisher: { '@id': `${SITE}/#organization` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        articleSection: article.category,
        keywords: article.keywords || '电子名片,数字名片,名片制作',
        inLanguage: 'zh-CN',
        isAccessibleForFree: true,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
        <nav className="text-xs text-slate-500" aria-label="面包屑">
          <Link href="/" className="hover:text-[#1447E6]">
            首页
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/news" className="hover:text-[#1447E6]">
            新闻动态
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-slate-700">{article.category}</span>
        </nav>

        <header className="mt-5 max-w-[760px]">
          <h1 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
            <span>{article.author}</span>
            <time dateTime={modifiedAt}>更新于 {formatDate(modifiedAt)}</time>
            <span>{readingMinutesOf(article.html)} 分钟阅读</span>
          </div>
        </header>

        <form
          action="/news"
          method="get"
          role="search"
          className="mt-6 flex max-w-[420px] items-center gap-2"
        >
          <label htmlFor="article-search" className="sr-only">
            搜索文章
          </label>
          <input
            id="article-search"
            name="q"
            type="search"
            maxLength={60}
            placeholder="搜索文章，例如：名片制作、企业名片"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1447E6] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-[#1447E6] px-4 py-2 text-sm font-medium text-white hover:bg-[#1039B8]"
          >
            搜索
          </button>
        </form>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_240px]">
          <div>
            {article.summary ? (
              <p className="mb-8 max-w-[760px] border-l-2 border-[#1447E6]/30 pl-4 text-base leading-[1.8] text-slate-600">
                {article.summary}
              </p>
            ) : null}
            <div
              className="article-body max-w-[760px]"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />
          </div>

          {headings.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24 border-l border-slate-200 pl-4">
                <p className="text-xs font-semibold text-slate-900">本文目录</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {headings.map((heading) => (
                    <li key={`${heading.id}-${heading.title}`}>
                      <a
                        href={`#${heading.id}`}
                        className={`block text-slate-600 hover:text-[#1447E6] ${
                          heading.level === 3 ? 'pl-3 text-xs' : ''
                        }`}
                      >
                        {heading.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-200 pt-8">
            <h2 className="text-lg font-semibold text-slate-900">继续了解</h2>
            <ul className="mt-4 divide-y divide-slate-200">
              {related.map((item) => (
                <li key={item.id} className="py-4">
                  <Link
                    href={articleHref(item.slug)}
                    className="text-base font-medium text-slate-900 hover:text-[#1447E6]"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{item.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
