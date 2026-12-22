import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { changePassword, SESSION_COOKIE, sessionUser } from '@/lib/cms/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const store = await cookies();
  const username = sessionUser(store.get(SESSION_COOKIE)?.value);
  if (!username) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const body = (await request.json().catch(() => ({}))) as {
    currentPassword?: string;
    nextPassword?: string;
  };

  const result = changePassword(username, body.currentPassword ?? '', body.nextPassword ?? '');
  if (!result.ok) {
    return NextResponse.json({ error: result.message ?? '修改失败' }, { status: 400 });
  }

  store.delete(SESSION_COOKIE);
  return NextResponse.json({ ok: true, relogin: true });
}
