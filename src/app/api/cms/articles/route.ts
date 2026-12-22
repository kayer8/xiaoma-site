import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, sessionUser } from '@/lib/cms/auth';
import { createArticle, listAllArticles } from '@/lib/cms/articles';
import { pushArticleToBaidu } from '@/lib/cms/seo-push';
import { sanitizeArticleHtml, summaryFromHtml } from '@/lib/cms/sanitize';
import type { ArticleInput } from '@/lib/cms/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireUser() {
  const store = await cookies();
  return sessionUser(store.get(SESSION_COOKIE)?.value);
}

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });
  return NextResponse.json({ articles: listAllArticles() });
}

export async function POST(request: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const body = (await request.json().catch(() => ({}))) as Partial<ArticleInput>;
  if (!body.title?.trim()) {
    return NextResponse.json({ error: '标题不能为空' }, { status: 400 });
  }

  const html = sanitizeArticleHtml(body.html ?? '');
  const article = createArticle({
    title: body.title.trim(),
    slug: body.slug?.trim() ?? '',
    summary: body.summary?.trim() || summaryFromHtml(html),
    html,
    category: body.category ?? '使用教程',
    author: body.author?.trim() || '小马名片通内容团队',
    cover: body.cover ?? '',
    keywords: body.keywords ?? '',
    status: body.status === 'published' ? 'published' : 'draft',
    seoTitle: body.seoTitle ?? '',
    seoDescription: body.seoDescription ?? '',
    pinned: body.pinned === true,
    publishAt: body.publishAt ?? '',
  });

  if (article.status === 'published') pushArticleToBaidu(article.slug);

  return NextResponse.json({ article });
}
