import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, sessionUser } from '@/lib/cms/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const store = await cookies();
  const username = sessionUser(store.get(SESSION_COOKIE)?.value);
  return NextResponse.json({ username });
}
