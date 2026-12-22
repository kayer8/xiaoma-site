import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, sessionUser } from '@/lib/cms/auth';
import { deleteArticle, findArticleById, updateArticle } from '@/lib/cms/articles';
import { pushArticleToBaidu } from '@/lib/cms/seo-push';
import { sanitizeArticleHtml, summaryFromHtml } from '@/lib/cms/sanitize';
import type { ArticleInput } from '@/lib/cms/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireUser() {
  const store = await cookies();
  return sessionUser(store.get(SESSION_COOKIE)?.value);
}

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const { id } = await params;
  const article = findArticleById(id);
  if (!article) return NextResponse.json({ error: '文章不存在' }, { status: 404 });
  return NextResponse.json({ article });
}

export async function PUT(request: Request, { params }: Context) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const { id } = await params;
  const current = findArticleById(id);
  if (!current) return NextResponse.json({ error: '文章不存在' }, { status: 404 });

  const body = (await request.json().catch(() => ({}))) as Partial<ArticleInput>;
  if (!body.title?.trim()) {
    return NextResponse.json({ error: '标题不能为空' }, { status: 400 });
  }

  const html = sanitizeArticleHtml(body.html ?? '');
  const article = updateArticle(id, {
    id,
    title: body.title.trim(),
    slug: body.slug?.trim() ?? current.slug,
    summary: body.summary?.trim() || summaryFromHtml(html),
    html,
    category: body.category ?? current.category,
    author: body.author?.trim() || current.author,
    cover: body.cover ?? current.cover,
    keywords: body.keywords ?? current.keywords,
    status: body.status === 'published' ? 'published' : 'draft',
    seoTitle: body.seoTitle ?? '',
    seoDescription: body.seoDescription ?? '',
    pinned: body.pinned ?? current.pinned,
    publishAt: body.publishAt ?? current.publishAt,
  });

  if (article.status === 'published') pushArticleToBaidu(article.slug);

  return NextResponse.json({ article });
}

export async function DELETE(_request: Request, { params }: Context) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const { id } = await params;
  deleteArticle(id);
  return NextResponse.json({ ok: true });
}
