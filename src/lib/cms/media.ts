import 'server-only';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { database, mediaDirectory } from './db';
import type { MediaItem } from './types';

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']);
const MAX_SIZE = 8 * 1024 * 1024;

const EXT_BY_MIME: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
};

interface MediaRow {
  id: string;
  filename: string;
  mime: string;
  size: number;
  width: number;
  height: number;
  created_at: string;
}

function toItem(row: MediaRow): MediaItem {
  return {
    id: row.id,
    filename: row.filename,
    mime: row.mime,
    size: row.size,
    width: row.width,
    height: row.height,
    createdAt: row.created_at,
  };
}

/** 对外地址：由 /api/cms/media/[id] 回源文件。 */
export function mediaUrl(id: string): string {
  return `/api/cms/media/${id}`;
}

export function listMedia(limit = 60): MediaItem[] {
  const rows = database()
    .prepare('SELECT * FROM media ORDER BY created_at DESC LIMIT ?')
    .all(limit) as unknown as MediaRow[];
  return rows.map(toItem);
}

export function findMedia(id: string): MediaItem | undefined {
  const row = database().prepare('SELECT * FROM media WHERE id = ?').get(id) as
    | MediaRow
    | undefined;
  return row ? toItem(row) : undefined;
}

function filePathOf(item: MediaItem): string {
  return path.join(mediaDirectory, `${item.id}${EXT_BY_MIME[item.mime] ?? '.bin'}`);
}

/** 读取媒体文件内容，供路由回源。 */
export function readMediaFile(id: string): { data: Buffer; mime: string } | undefined {
  const item = findMedia(id);
  if (!item) return undefined;
  try {
    return { data: readFileSync(filePathOf(item)), mime: item.mime };
  } catch {
    return undefined;
  }
}

export interface UploadInput {
  name: string;
  type: string;
  size: number;
  data: Uint8Array;
}

export interface UploadResult {
  ok: boolean;
  item?: MediaItem;
  message?: string;
}

/** 保存上传文件：只接受图片，限制 8MB；文件名只用于展示，磁盘名用 id。 */
export function saveMedia(input: UploadInput): UploadResult {
  if (!ALLOWED.has(input.type)) {
    return { ok: false, message: '只支持 JPG、PNG、WebP、GIF、SVG 图片' };
  }
  if (input.size > MAX_SIZE) {
    return { ok: false, message: '图片不能超过 8MB' };
  }

  const id = crypto.randomUUID();
  const item: MediaItem = {
    id,
    filename: input.name.slice(-80),
    mime: input.type,
    size: input.size,
    width: 0,
    height: 0,
    createdAt: new Date().toISOString(),
  };

  mkdirSync(mediaDirectory, { recursive: true });
  writeFileSync(filePathOf(item), Buffer.from(input.data));

  database()
    .prepare(
      'INSERT INTO media (id, filename, mime, size, width, height, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
    .run(item.id, item.filename, item.mime, item.size, item.width, item.height, item.createdAt);

  return { ok: true, item };
}

export function deleteMedia(id: string): void {
  const item = findMedia(id);
  if (item) {
    try {
      writeFileSync(filePathOf(item), '');
    } catch {
      // 文件已不存在时忽略
    }
  }
  database().prepare('DELETE FROM media WHERE id = ?').run(id);
}
