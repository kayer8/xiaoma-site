import 'server-only';
import { database } from './db';
import { isAsciiSlug, keywordSlug, uniqueSlug } from './slug';
import type { Article, ArticleInput, ArticleStatus } from './types';

interface ArticleRow {
  id: string;
  title: string;
  slug: string;
  summary: string;
  html: string;
  category: string;
  author: string;
  cover: string;
  keywords: string;
  status: string;
  seo_title: string;
  seo_description: string;
  created_at: string;
  updated_at: string;
  published_at: string;
  pinned: number;
  publish_at: string;
}

function toArticle(row: ArticleRow): Article {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    html: row.html,
    category: row.category,
    author: row.author,
    cover: row.cover,
    keywords: row.keywords,
    status: row.status === 'published' ? 'published' : 'draft',
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at,
    pinned: row.pinned === 1,
    publishAt: row.publish_at,
  };
}

/** 已发布文章的公开地址。 */
export function articleHref(slug: string): string {
  return `/news/${encodeURIComponent(slug)}`;
}

/** 到点才对外可见：定时文章在 publish_at 之前不进入列表与详情。 */
const VISIBLE_SQL = `status = 'published' AND (publish_at = '' OR publish_at <= ?)`;

export function listPublishedArticles(): Article[] {
  const rows = database()
    .prepare(
      `SELECT * FROM article WHERE ${VISIBLE_SQL}
       ORDER BY pinned DESC, published_at DESC, updated_at DESC`,
    )
    .all(new Date().toISOString()) as unknown as ArticleRow[];
  return rows.map(toArticle);
}

export function findPublishedArticle(slug: string): Article | undefined {
  const row = database()
    .prepare(`SELECT * FROM article WHERE slug = ? AND ${VISIBLE_SQL}`)
    .get(slug, new Date().toISOString()) as unknown as ArticleRow | undefined;
  return row ? toArticle(row) : undefined;
}

/** 后台列表：包含草稿与未到点的定时文章，置顶优先。 */
export function listAllArticles(): Article[] {
  const rows = database()
    .prepare('SELECT * FROM article ORDER BY pinned DESC, updated_at DESC')
    .all() as unknown as ArticleRow[];
  return rows.map(toArticle);
}

export function findArticleById(id: string): Article | undefined {
  const row = database().prepare('SELECT * FROM article WHERE id = ?').get(id) as
    | ArticleRow
    | undefined;
  return row ? toArticle(row) : undefined;
}

function takenSlugs(exceptId = ''): Set<string> {
  const rows = database()
    .prepare('SELECT slug FROM article WHERE id <> ?')
    .all(exceptId) as unknown as { slug: string }[];
  return new Set(rows.map((row) => row.slug));
}

/** 手填中文地址时也转成拼音，保证对外地址始终是 ASCII。 */
function resolveSlug(requested: string, title: string): string {
  const raw = requested.trim();
  if (!raw) return keywordSlug(title);
  return isAsciiSlug(raw) ? raw : keywordSlug(raw);
}

/** 发布时间的取值：定时发布用计划时间，立即发布用当前时间。 */
function resolvePublishedAt(status: ArticleStatus, publishAt: string, fallback: string): string {
  if (status !== 'published') return fallback;
  const now = new Date().toISOString();
  if (publishAt && publishAt > now) return publishAt;
  return fallback || now;
}

export function createArticle(input: ArticleInput): Article {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const base = resolveSlug(input.slug, input.title);
  const slug = uniqueSlug(base, takenSlugs());
  const publishAt = input.publishAt ?? '';
  const publishedAt =
    input.status === 'published' ? resolvePublishedAt(input.status, publishAt, now) : '';

  database()
    .prepare(
      `INSERT INTO article (id, title, slug, summary, html, category, author, cover, keywords, status, seo_title, seo_description, created_at, updated_at, published_at, pinned, publish_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      id,
      input.title,
      slug,
      input.summary,
      input.html,
      input.category,
      input.author,
      input.cover,
      input.keywords,
      input.status,
      input.seoTitle,
      input.seoDescription,
      now,
      now,
      publishedAt,
      input.pinned ? 1 : 0,
      publishAt,
    );

  return findArticleById(id)!;
}

export function updateArticle(id: string, input: ArticleInput): Article {
  const current = findArticleById(id);
  if (!current) throw new Error('文章不存在');

  const now = new Date().toISOString();
  const base = resolveSlug(input.slug, input.title) || current.slug;
  const slug = base === current.slug ? base : uniqueSlug(base, takenSlugs(id));
  const publishAt = input.publishAt ?? '';
  const publishedAt =
    input.status === 'published'
      ? resolvePublishedAt(input.status, publishAt, current.publishedAt || now)
      : current.publishedAt;

  // 地址变更时记录 301，避免已收录链接失效。
  if (slug !== current.slug) {
    database()
      .prepare('INSERT OR REPLACE INTO redirect (from_slug, to_slug) VALUES (?, ?)')
      .run(current.slug, slug);
  }

  database()
    .prepare(
      `UPDATE article SET title = ?, slug = ?, summary = ?, html = ?, category = ?, author = ?, cover = ?, keywords = ?, status = ?, seo_title = ?, seo_description = ?, updated_at = ?, published_at = ?, pinned = ?, publish_at = ? WHERE id = ?`,
    )
    .run(
      input.title,
      slug,
      input.summary,
      input.html,
      input.category,
      input.author,
      input.cover,
      input.keywords,
      input.status,
      input.seoTitle,
      input.seoDescription,
      now,
      publishedAt,
      input.pinned ? 1 : 0,
      publishAt,
      id,
    );

  return findArticleById(id)!;
}

export function deleteArticle(id: string): void {
  database().prepare('DELETE FROM article WHERE id = ?').run(id);
}

/** 查询文章地址的历史 301 目标。 */
export function findRedirect(fromSlug: string): string | undefined {
  const row = database()
    .prepare('SELECT to_slug FROM redirect WHERE from_slug = ?')
    .get(fromSlug) as unknown as { to_slug: string } | undefined;
  return row?.to_slug;
}

export type BatchAction = 'publish' | 'draft' | 'delete' | 'pin' | 'unpin';

/** 批量操作：发布、转草稿、删除、置顶、取消置顶。 */
export function batchUpdateArticles(ids: string[], action: BatchAction): number {
  if (ids.length === 0) return 0;
  const now = new Date().toISOString();
  const placeholders = ids.map(() => '?').join(',');
  const db = database();

  switch (action) {
    case 'publish': {
      // 到点仍未到的定时文章保持原计划，其余立即上线
      const result = db
        .prepare(
          `UPDATE article
           SET status = 'published',
               publish_at = '',
               published_at = CASE
                 WHEN published_at = '' OR published_at > ? THEN ?
                 ELSE published_at
               END,
               updated_at = ?
           WHERE id IN (${placeholders})`,
        )
        .run(now, now, now, ...ids);
      return Number(result.changes);
    }
    case 'draft': {
      const result = db
        .prepare(`UPDATE article SET status = 'draft', updated_at = ? WHERE id IN (${placeholders})`)
        .run(now, ...ids);
      return Number(result.changes);
    }
    case 'pin':
    case 'unpin': {
      const result = db
        .prepare(
          `UPDATE article SET pinned = ?, updated_at = ? WHERE id IN (${placeholders})`,
        )
        .run(action === 'pin' ? 1 : 0, now, ...ids);
      return Number(result.changes);
    }
    case 'delete': {
      const result = db.prepare(`DELETE FROM article WHERE id IN (${placeholders})`).run(...ids);
      return Number(result.changes);
    }
    default:
      return 0;
  }
}

/** 去掉标签后的纯文本，用于估算阅读时长。 */
export function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function readingMinutesOf(html: string): number {
  return Math.max(1, Math.ceil(htmlToText(html).length / 450));
}

/** 给正文 H2/H3 补齐目录锚点 id，已有 id 保持不变。 */
export function withHeadingIds(html: string): string {
  const used = new Set<string>();
  for (const match of html.matchAll(/<h[23]\b[^>]*\bid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
    const id = match[1] || match[2];
    if (id) used.add(id);
  }

  let index = 0;
  return html.replace(/<(h[23])\b([^>]*)>/gi, (full, tag: string, attrs: string) => {
    if (/\bid\s*=\s*(?:"[^"]*"|'[^']*')/i.test(attrs)) return full;
    let id: string;
    do {
      index += 1;
      id = `section-${index}`;
    } while (used.has(id));
    used.add(id);
    return `<${tag}${attrs} id="${id}">`;
  });
}

/** 从正文提取 H2/H3 标题，用于文章目录。调用前先用 withHeadingIds 补齐 id。 */
export function htmlHeadings(html: string): { id: string; title: string; level: number }[] {
  const headings: { id: string; title: string; level: number }[] = [];
  const regex =
    /<h([23])\b[^>]*\bid\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html))) {
    const title = match[4].replace(/<[^>]+>/g, '').trim();
    if (!title) continue;
    headings.push({
      id: match[2] || match[3],
      title,
      level: Number(match[1]),
    });
  }
  return headings;
}
