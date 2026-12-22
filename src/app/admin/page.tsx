'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ARTICLE_CATEGORIES } from '@/lib/cms/types';
import { RichEditor } from '@/components/admin/rich-editor';

interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  html: string;
  category: string;
  author: string;
  cover: string;
  keywords: string;
  status: 'draft' | 'published';
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
  publishedAt: string;
  pinned: boolean;
  publishAt: string;
}

interface Draft {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  html: string;
  category: string;
  author: string;
  cover: string;
  keywords: string;
  status: 'draft' | 'published';
  seoTitle: string;
  seoDescription: string;
  pinned: boolean;
  publishAt: string;
}

interface MediaItem {
  id: string;
  filename: string;
  mime: string;
  size: number;
  createdAt: string;
}

const EMPTY_DRAFT: Draft = {
  title: '',
  slug: '',
  summary: '',
  html: '',
  category: ARTICLE_CATEGORIES[0],
  author: '小马名片通内容团队',
  cover: '',
  keywords: '',
  status: 'draft',
  seoTitle: '',
  seoDescription: '',
  pinned: false,
  publishAt: '',
};

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1447E6] focus:outline-none';

/** ISO 时间转 datetime-local 需要的本地格式。 */
function toLocalInput(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (value: number) => String(value).padStart(2, '0');
  const day = date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  const time = pad(date.getHours()) + ':' + pad(date.getMinutes());
  return day + 'T' + time;
}

/** 批量按钮样式。 */
function batchButtonClass(danger?: boolean): string {
  const base = 'rounded-lg border px-3 py-1.5 disabled:opacity-40 ';
  return danger
    ? base + 'border-rose-200 text-rose-600 hover:bg-rose-50'
    : base + 'border-slate-300 text-slate-700 hover:border-[#1447E6] hover:text-[#1447E6]';
}

/** 列表状态徽标样式。 */
function statusClass(scheduled: boolean, status: 'draft' | 'published'): string {
  const base = 'rounded-md px-2 py-0.5 text-xs ';
  if (scheduled) return base + 'bg-amber-50 text-amber-700';
  return base + (status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600');
}

function toDraft(article: Article): Draft {
  return { ...article };
}

type View = 'list' | 'editor' | 'password';

export default function AdminPage() {
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [articles, setArticles] = useState<Article[]>([]);
  const [view, setView] = useState<View>('list');
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'scheduled'>(
    'all',
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const refresh = useCallback(async () => {
    const response = await fetch('/api/cms/articles', { cache: 'no-store' });
    if (!response.ok) return;
    const data = (await response.json()) as { articles: Article[] };
    setArticles(data.articles);
  }, []);

  useEffect(() => {
    fetch('/api/cms/auth/session', { cache: 'no-store' })
      .then((response) => response.json())
      .then((data: { username: string | null }) => setUser(data.username))
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (!user) return;
    void refresh();
  }, [user, refresh]);

  const stats = useMemo(
    () => ({
      total: articles.length,
      published: articles.filter((item) => item.status === 'published').length,
      draft: articles.filter((item) => item.status === 'draft').length,
    }),
    [articles],
  );

  const now = new Date().toISOString();

  /** 列表筛选：状态、分类、关键词（标题 / 地址）。 */
  const visibleArticles = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return articles.filter((item) => {
      const isScheduled = item.status === 'published' && item.publishAt > now;
      if (statusFilter === 'published' && (item.status !== 'published' || isScheduled)) return false;
      if (statusFilter === 'draft' && item.status !== 'draft') return false;
      if (statusFilter === 'scheduled' && !isScheduled) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!keyword) return true;
      return (item.title + ' ' + item.slug).toLowerCase().includes(keyword);
    });
  }, [articles, statusFilter, categoryFilter, query, now]);

  async function handleLogin(username: string, password: string) {
    setBusy(true);
    setMessage('');
    const response = await fetch('/api/cms/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    setBusy(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      setMessage(data.error ?? '账号或密码不正确');
      return;
    }
    setUser(username);
  }

  async function handleLogout() {
    await fetch('/api/cms/auth/logout', { method: 'POST' });
    setUser(null);
    setArticles([]);
    setView('list');
  }

  async function handleSave(nextStatus: Draft['status']) {
    if (!draft.title.trim()) {
      setMessage('请先填写标题');
      return;
    }
    setBusy(true);
    setMessage('');
    const payload = {
      ...draft,
      status: nextStatus,
      slug: draft.slug.trim(),
    };
    const url = draft.id ? `/api/cms/articles/${draft.id}` : '/api/cms/articles';
    const response = await fetch(url, {
      method: draft.id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    setBusy(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      setMessage(data.error ?? '保存失败');
      return;
    }
    const data = (await response.json()) as { article: Article };
    setDraft(toDraft(data.article));
    setMessage(nextStatus === 'published' ? '已发布，前台立即可见' : '已保存草稿');
    await refresh();
  }

  async function handleDelete(id: string) {
    if (!window.confirm('确认删除这篇文章？删除后无法恢复。')) return;
    await fetch(`/api/cms/articles/${id}`, { method: 'DELETE' });
    await refresh();
    setMessage('已删除');
  }

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    setSelected((prev) =>
      prev.size === visibleArticles.length ? new Set() : new Set(visibleArticles.map((item) => item.id)),
    );
  }

  async function handleBatch(action: 'publish' | 'draft' | 'pin' | 'unpin' | 'delete') {
    const ids = [...selected];
    if (ids.length === 0) {
      setMessage('请先选择文章');
      return;
    }
    if (action === 'delete' && !window.confirm('确认删除选中的 ' + ids.length + ' 篇文章？')) return;

    setBusy(true);
    const response = await fetch('/api/cms/articles/batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ids }),
    });
    setBusy(false);
    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      setMessage(data.error ?? '批量操作失败');
      return;
    }
    const data = (await response.json()) as { affected: number };
    setSelected(new Set());
    setMessage('已处理 ' + data.affected + ' 篇');
    await refresh();
  }

  async function handlePasswordChange(current: string, next: string) {
    setBusy(true);
    const response = await fetch('/api/cms/auth/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: current, nextPassword: next }),
    });
    setBusy(false);
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setMessage(data.error ?? '修改失败');
      return;
    }
    setMessage('密码已修改，请重新登录');
    setUser(null);
    setView('list');
  }

  async function uploadTo(urlTarget: 'cover' | 'body', file: File) {
    setBusy(true);
    const form = new FormData();
    form.append('file', file);
    const response = await fetch('/api/cms/media', { method: 'POST', body: form });
    setBusy(false);
    const data = (await response.json().catch(() => ({}))) as {
      item?: MediaItem;
      error?: string;
    };
    if (!response.ok || !data.item) {
      setMessage(data.error ?? '上传失败');
      return;
    }
    const url = `/api/cms/media/${data.item.id}`;
    setDraft((prev) => ({ ...prev, cover: url }));
    setMessage(urlTarget === 'cover' ? '封面已更新' : '已上传');
  }

  /** 粘贴后自动补齐标题、摘要、地址与封面，只填空字段，不覆盖已填写内容。 */
  function handleExtract(info: { title?: string; summary?: string; cover?: string }) {
    setDraft((prev) => {
      const next = { ...prev };
      if (!prev.title.trim() && info.title) {
        next.title = info.title.slice(0, 60);
      }
      if (!prev.summary.trim() && info.summary) next.summary = info.summary;
      if (!prev.cover.trim() && info.cover) next.cover = info.cover;
      if (!next.seoTitle && next.title) next.seoTitle = next.title;
      return next;
    });
  }

  if (user === undefined) {
    return <div className="p-10 text-sm text-slate-500">加载中…</div>;
  }

  if (!user) {
    return <LoginView busy={busy} message={message} onSubmit={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-52 shrink-0 border-r border-slate-200 bg-white px-3 py-5 lg:block">
        <p className="px-3 text-sm font-semibold text-slate-900">小马名片通</p>
        <p className="px-3 text-[11px] text-slate-400">内容后台</p>
        <nav className="mt-5 space-y-1 text-sm">
          {[
            { key: 'list' as View, label: `文章管理 (${stats.total})` },
            { key: 'password' as View, label: '账号设置' },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setView(item.key);
                setMessage('');
              }}
              className={`w-full rounded-lg px-3 py-2 text-left transition-colors ${
                view === item.key || (view === 'editor' && item.key === 'list')
                  ? 'bg-[#EFF4FF] font-medium text-[#1447E6]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => window.open('/news', '_blank')}
          className="mt-6 w-full rounded-lg border border-slate-200 px-3 py-2 text-left text-xs text-slate-500 hover:border-slate-300"
        >
          查看线上新闻页 ↗
        </button>
      </aside>

      <div className="min-w-0 flex-1 bg-slate-50">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-900">
              {view === 'editor' ? (draft.id ? '编辑文章' : '新建文章') : view === 'password' ? '账号设置' : '文章管理'}
            </span>
            <span className="text-xs text-slate-400">
              已发布 {stats.published} · 草稿 {stats.draft}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {view !== 'editor' && (
              <button
                type="button"
                onClick={() => {
                  setDraft(EMPTY_DRAFT);
                  setView('editor');
                  setMessage('');
                }}
                className="rounded-lg bg-[#1447E6] px-4 py-2 font-medium text-white hover:bg-[#1039B8]"
              >
                新建文章
              </button>
            )}
            <span className="text-xs text-slate-500">{user}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700 hover:border-rose-400 hover:text-rose-600"
            >
              退出
            </button>
          </div>
        </header>

        {message && (
          <div className="mx-4 mt-3 rounded-lg bg-[#EFF4FF] px-3 py-2 text-sm text-[#1447E6] sm:mx-6">
            {message}
          </div>
        )}

        <div className="px-4 py-4 sm:px-6">
          {view === 'list' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs">
                <div className="flex items-center gap-1">
                  {[
                    { key: 'all' as const, label: '全部' },
                    { key: 'published' as const, label: '已发布' },
                    { key: 'draft' as const, label: '草稿' },
                    { key: 'scheduled' as const, label: '定时' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setStatusFilter(item.key)}
                      className={
                        'rounded-md px-2.5 py-1 ' +
                        (statusFilter === item.key
                          ? 'bg-[#1447E6] text-white'
                          : 'text-slate-600 hover:bg-slate-100')
                      }
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="rounded-md border border-slate-300 px-2 py-1 text-xs text-slate-700 focus:border-[#1447E6] focus:outline-none"
                >
                  <option value="all">全部分类</option>
                  {ARTICLE_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="搜索标题或地址"
                  className="w-40 rounded-md border border-slate-300 px-2 py-1 text-xs text-slate-700 placeholder-slate-400 focus:border-[#1447E6] focus:outline-none"
                />

                <span className="text-slate-400">
                  共 {visibleArticles.length} / {articles.length} 篇
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={
                      visibleArticles.length > 0 && selected.size === visibleArticles.length
                    }
                    onChange={toggleSelectAll}
                  />
                  全选
                </label>
                <span className="text-xs text-slate-400">已选 {selected.size} 篇</span>
                <div className="ml-auto flex flex-wrap gap-2 text-xs">
                  <button
                    type="button"
                    disabled={busy || selected.size === 0}
                    onClick={() => void handleBatch('publish')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:border-[#1447E6] hover:text-[#1447E6] disabled:opacity-40"
                  >
                    发布
                  </button>
                  <button
                    type="button"
                    disabled={busy || selected.size === 0}
                    onClick={() => void handleBatch('draft')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:border-[#1447E6] hover:text-[#1447E6] disabled:opacity-40"
                  >
                    转草稿
                  </button>
                  <button
                    type="button"
                    disabled={busy || selected.size === 0}
                    onClick={() => void handleBatch('pin')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:border-[#1447E6] hover:text-[#1447E6] disabled:opacity-40"
                  >
                    置顶
                  </button>
                  <button
                    type="button"
                    disabled={busy || selected.size === 0}
                    onClick={() => void handleBatch('unpin')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:border-[#1447E6] hover:text-[#1447E6] disabled:opacity-40"
                  >
                    取消置顶
                  </button>
                  <button
                    type="button"
                    disabled={busy || selected.size === 0}
                    onClick={() => void handleBatch('delete')}
                    className="rounded-lg border border-rose-200 px-3 py-1.5 text-rose-600 hover:bg-rose-50 disabled:opacity-40"
                  >
                    删除
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="w-10 px-3 py-3" />
                      <th className="px-4 py-3 font-medium">标题</th>
                      <th className="px-4 py-3 font-medium">分类</th>
                      <th className="px-4 py-3 font-medium">状态</th>
                      <th className="px-4 py-3 font-medium">更新时间</th>
                      <th className="px-4 py-3 font-medium">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleArticles.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                          {articles.length === 0
                            ? '还没有文章，点右上角「新建文章」开始'
                            : '没有匹配的文章，试试调整筛选条件'}
                        </td>
                      </tr>
                    )}
                    {visibleArticles.map((article) => {
                      const scheduled =
                        article.status === 'published' &&
                        article.publishAt > new Date().toISOString();
                      return (
                        <tr key={article.id} className="hover:bg-slate-50/70">
                          <td className="px-3 py-3">
                            <input
                              type="checkbox"
                              checked={selected.has(article.id)}
                              onChange={() => toggleSelect(article.id)}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => {
                                setDraft(toDraft(article));
                                setView('editor');
                                setMessage('');
                              }}
                              className="text-left font-medium text-slate-900 hover:text-[#1447E6]"
                            >
                              {article.pinned && (
                                <span className="mr-1.5 rounded bg-[#EFF4FF] px-1.5 py-0.5 text-[11px] text-[#1447E6]">
                                  置顶
                                </span>
                              )}
                              {article.title}
                            </button>
                            <p className="mt-0.5 truncate text-xs text-slate-400">
                              /news/{article.slug}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-slate-600">{article.category}</td>
                          <td className="px-4 py-3">
                            <span
                              className={
                                'rounded-md px-2 py-0.5 text-xs ' +
                                (scheduled
                                  ? 'bg-amber-50 text-amber-700'
                                  : article.status === 'published'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-slate-100 text-slate-600')
                              }
                            >
                              {scheduled
                                ? '定时 ' + article.publishAt.slice(0, 16).replace('T', ' ')
                                : article.status === 'published'
                                  ? '已发布'
                                  : '草稿'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-500">
                            {article.updatedAt.slice(0, 10)}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleDelete(article.id)}
                              className="text-xs text-rose-600 hover:underline"
                            >
                              删除
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {view === 'editor' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setView('list');
                    setMessage('');
                  }}
                  className="text-sm text-slate-600 hover:text-[#1447E6]"
                >
                  ← 返回列表
                </button>
                <div className="flex items-center gap-2">
                  {draft.status === 'published' && (
                    <button
                      type="button"
                      onClick={() => window.open(`/news/${encodeURIComponent(draft.slug)}`, '_blank')}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 hover:border-[#1447E6] hover:text-[#1447E6]"
                    >
                      预览
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleSave('draft')}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:border-[#1447E6] hover:text-[#1447E6] disabled:opacity-60"
                  >
                    保存草稿
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleSave('published')}
                    className="rounded-lg bg-[#1447E6] px-4 py-2 text-sm font-medium text-white hover:bg-[#1039B8] disabled:opacity-60"
                  >
                    发布
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
                <div className="space-y-3">
                  <input
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-lg font-semibold text-slate-900 placeholder-slate-400 focus:border-[#1447E6] focus:outline-none"
                    placeholder="文章标题（也可以直接粘贴正文，自动生成）"
                    maxLength={60}
                    value={draft.title}
                    onChange={(event) =>
                      setDraft((prev) => ({ ...prev, title: event.target.value }))
                    }
                  />

                  <RichEditor
                    value={draft.html}
                    onChange={(html) => setDraft((prev) => ({ ...prev, html }))}
                    onExtract={handleExtract}
                  />

                  <div className="block text-xs font-medium text-slate-600">
                    摘要（列表页展示，粘贴后自动生成，可手动调整）
                    <textarea
                      className={`${inputClass} mt-1`}
                      rows={3}
                      maxLength={120}
                      value={draft.summary}
                      onChange={(event) => setDraft((prev) => ({ ...prev, summary: event.target.value }))}
                    />
                    <p className="mt-1 text-[11px] font-normal text-slate-400">
                      {draft.summary.length}/120 字，建议 60–120 字
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold text-slate-700">封面</p>
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                      {draft.cover ? (
                        <img src={draft.cover} alt="封面预览" className="h-32 w-full object-cover" />
                      ) : (
                        <div className="flex h-32 items-center justify-center text-xs text-slate-400">
                          未设置封面
                        </div>
                      )}
                    </div>
                    <label className="flex cursor-pointer items-center justify-center rounded-lg bg-[#1447E6] px-3 py-2 text-xs font-medium text-white hover:bg-[#1039B8]">
                      {busy ? '上传中…' : '上传封面'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) void uploadTo('cover', file);
                          event.target.value = '';
                        }}
                      />
                    </label>
                    <input
                      className={inputClass}
                      placeholder="或直接填图片地址"
                      value={draft.cover}
                      onChange={(event) => setDraft((prev) => ({ ...prev, cover: event.target.value }))}
                    />
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                    <label className="block text-xs font-medium text-slate-600">
                      地址 slug（留空自动按标题生成拼音）
                      <input
                        className={`${inputClass} mt-1`}
                        maxLength={40}
                        value={draft.slug}
                        onChange={(event) => setDraft((prev) => ({ ...prev, slug: event.target.value }))}
                        placeholder="留空自动生成，如 dianzi-mingpian-zhizuo"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-600">
                      分类
                      <select
                        className={`${inputClass} mt-1`}
                        value={draft.category}
                        onChange={(event) => setDraft((prev) => ({ ...prev, category: event.target.value }))}
                      >
                        {ARTICLE_CATEGORIES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block text-xs font-medium text-slate-600">
                      作者
                      <input
                        className={`${inputClass} mt-1`}
                        value={draft.author}
                        onChange={(event) => setDraft((prev) => ({ ...prev, author: event.target.value }))}
                      />
                    </label>
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold text-slate-700">发布设置</p>
                    <label className="flex items-center gap-2 text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={draft.pinned}
                        onChange={(event) =>
                          setDraft((prev) => ({ ...prev, pinned: event.target.checked }))
                        }
                      />
                      在新闻列表置顶
                    </label>
                    <div className="block text-xs font-medium text-slate-600">
                      定时发布
                      <input
                        type="datetime-local"
                        className={`${inputClass} mt-1`}
                        value={toLocalInput(draft.publishAt)}
                        onChange={(event) =>
                          setDraft((prev) => ({
                            ...prev,
                            publishAt: event.target.value
                              ? new Date(event.target.value).toISOString()
                              : '',
                          }))
                        }
                      />
                      <p className="mt-1 text-[11px] font-normal text-slate-400">
                        留空立即发布；设为未来时间则到点自动对外可见
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold text-slate-700">SEO</p>
                    <div className="block text-xs font-medium text-slate-600">
                      SEO 标题
                      <input
                        className={`${inputClass} mt-1`}
                        maxLength={30}
                        value={draft.seoTitle}
                        onChange={(event) => setDraft((prev) => ({ ...prev, seoTitle: event.target.value }))}
                        placeholder="留空用文章标题"
                      />
                      <p className="mt-1 text-[11px] font-normal text-slate-400">
                        {draft.seoTitle.length}/30 字 · 搜索结果标题，建议 25–30 字，超出会被截断
                      </p>
                    </div>
                    <div className="block text-xs font-medium text-slate-600">
                      SEO 描述
                      <textarea
                        className={`${inputClass} mt-1`}
                        rows={3}
                        maxLength={78}
                        value={draft.seoDescription}
                        onChange={(event) => setDraft((prev) => ({ ...prev, seoDescription: event.target.value }))}
                        placeholder="留空用摘要"
                      />
                      <p className="mt-1 text-[11px] font-normal text-slate-400">
                        {draft.seoDescription.length}/78 字 · 搜索结果摘要，建议 70–78 字
                      </p>
                    </div>
                    <div className="block text-xs font-medium text-slate-600">
                      关键词
                      <input
                        className={`${inputClass} mt-1`}
                        maxLength={100}
                        value={draft.keywords}
                        onChange={(event) => setDraft((prev) => ({ ...prev, keywords: event.target.value }))}
                        placeholder="电子名片,名片制作"
                      />
                      <p className="mt-1 text-[11px] font-normal text-slate-400">
                        3–6 个，英文逗号分隔，写入文章结构化数据
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'password' && (
            <PasswordView busy={busy} onSubmit={handlePasswordChange} />
          )}
        </div>
      </div>
    </div>
  );
}

function LoginView({
  busy,
  message,
  onSubmit,
}: {
  busy: boolean;
  message: string;
  onSubmit: (username: string, password: string) => void;
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="mx-auto max-w-[380px] px-4 py-20">
      <h1 className="text-xl font-semibold text-slate-900">小马名片通 · 内容后台</h1>
      <p className="mt-1 text-sm text-slate-500">请使用管理员账号登录</p>
      <form
        className="mt-6 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(username, password);
        }}
      >
        <input
          className={inputClass}
          placeholder="账号"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
        />
        <input
          className={inputClass}
          type="password"
          placeholder="密码"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />
        {message && <p className="text-sm text-rose-600">{message}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-[#1447E6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1039B8] disabled:opacity-60"
        >
          {busy ? '登录中…' : '登录'}
        </button>
      </form>
    </div>
  );
}

function PasswordView({
  busy,
  onSubmit,
}: {
  busy: boolean;
  onSubmit: (current: string, next: string) => void;
}) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');
  const [error, setError] = useState('');

  return (
    <div className="max-w-[420px] space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-base font-semibold text-slate-900">修改密码</h2>
      <form
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (next !== repeat) {
            setError('两次输入的新密码不一致');
            return;
          }
          setError('');
          onSubmit(current, next);
        }}
      >
        <input
          className={inputClass}
          type="password"
          placeholder="当前密码"
          value={current}
          onChange={(event) => setCurrent(event.target.value)}
          autoComplete="current-password"
        />
        <input
          className={inputClass}
          type="password"
          placeholder="新密码（至少 8 位）"
          value={next}
          onChange={(event) => setNext(event.target.value)}
          autoComplete="new-password"
        />
        <input
          className={inputClass}
          type="password"
          placeholder="重复新密码"
          value={repeat}
          onChange={(event) => setRepeat(event.target.value)}
          autoComplete="new-password"
        />
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-[#1447E6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1039B8] disabled:opacity-60"
        >
          {busy ? '提交中…' : '修改密码'}
        </button>
      </form>
    </div>
  );
}
