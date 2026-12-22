import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, sessionUser } from '@/lib/cms/auth';
import { batchUpdateArticles, type BatchAction } from '@/lib/cms/articles';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ACTIONS: BatchAction[] = ['publish', 'draft', 'delete', 'pin', 'unpin'];

export async function POST(request: Request) {
  const store = await cookies();
  const user = sessionUser(store.get(SESSION_COOKIE)?.value);
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const body = (await request.json().catch(() => ({}))) as {
    action?: string;
    ids?: string[];
  };

  const action = body.action as BatchAction | undefined;
  if (!action || !ACTIONS.includes(action)) {
    return NextResponse.json({ error: '不支持的操作' }, { status: 400 });
  }
  const ids = (body.ids ?? []).filter((id) => typeof id === 'string' && id.length > 0).slice(0, 200);
  if (ids.length === 0) {
    return NextResponse.json({ error: '请先选择文章' }, { status: 400 });
  }

  const affected = batchUpdateArticles(ids, action);
  return NextResponse.json({ ok: true, affected });
}
