import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, sessionUser } from '@/lib/cms/auth';
import { listMedia, saveMedia } from '@/lib/cms/media';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function requireUser() {
  const store = await cookies();
  return sessionUser(store.get(SESSION_COOKIE)?.value);
}

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });
  return NextResponse.json({ media: listMedia() });
}

export async function POST(request: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 });

  const form = await request.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: '请选择要上传的图片' }, { status: 400 });
  }

  const data = new Uint8Array(await file.arrayBuffer());
  const result = saveMedia({ name: file.name, type: file.type, size: file.size, data });
  if (!result.ok) {
    return NextResponse.json({ error: result.message ?? '上传失败' }, { status: 400 });
  }

  return NextResponse.json({ item: result.item });
}
