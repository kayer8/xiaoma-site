import { readMediaFile } from '@/lib/cms/media';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** 媒体文件回源：不暴露磁盘路径，按 id 读取并带上正确的 Content-Type。 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const file = readMediaFile(id);
  if (!file) return new Response('Not found', { status: 404 });

  return new Response(new Uint8Array(file.data), {
    headers: {
      'Content-Type': file.mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
