import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { login, SESSION_COOKIE } from '@/lib/cms/auth';
import { clearFailures, isLocked, recordFailure } from '@/lib/cms/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    username?: string;
    password?: string;
  };

  const key =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local';

  if (isLocked(key)) {
    return NextResponse.json({ error: '尝试次数过多，请 1 分钟后再试' }, { status: 429 });
  }

  const token = login(body.username?.trim() ?? '', body.password ?? '');
  if (!token) {
    recordFailure(key);
    return NextResponse.json({ error: '账号或密码不正确' }, { status: 401 });
  }

  clearFailures(key);

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ ok: true });
}
