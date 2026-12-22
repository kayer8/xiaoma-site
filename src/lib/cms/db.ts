import 'server-only';
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

/**
 * 内容库放在项目目录之外，避免构建产物与运行数据混在一起。
 * 部署时用 CMS_DATA_DIR 指向服务器上的持久目录。
 */
const dataDirEnv = 'CMS_DATA_DIR';
export const cmsDirectory = path.resolve(
  process.env[dataDirEnv] || path.join(homedir(), '.xiaoma-cms'),
);

export const mediaDirectory = path.join(cmsDirectory, 'media');

const globalStore = globalThis as typeof globalThis & { xmCmsDatabase?: DatabaseSync };

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;

CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin (
  username TEXT PRIMARY KEY,
  password_hash TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS session (
  token TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS article (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL DEFAULT '',
  html TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '使用教程',
  author TEXT NOT NULL DEFAULT '小马名片通内容团队',
  cover TEXT NOT NULL DEFAULT '',
  keywords TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT NOT NULL DEFAULT '',
  pinned INTEGER NOT NULL DEFAULT 0,
  publish_at TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS media (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  mime TEXT NOT NULL,
  size INTEGER NOT NULL,
  width INTEGER NOT NULL DEFAULT 0,
  height INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS redirect (
  from_slug TEXT PRIMARY KEY,
  to_slug TEXT NOT NULL
);
`;

/** 生成 scrypt 加盐哈希，格式：salt:hash。 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}

/** 校验密码，使用定长比较避免时序差异。 */
export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, 'hex');
  const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}


/** 老库补列：SQLite 不支持 IF NOT EXISTS 加列，先查再改。 */
function migrate(db: DatabaseSync) {
  const columns = new Set(
    (db.prepare('PRAGMA table_info(article)').all() as unknown as { name: string }[]).map(
      (row) => row.name,
    ),
  );
  if (!columns.has('pinned')) {
    db.exec('ALTER TABLE article ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0');
  }
  if (!columns.has('publish_at')) {
    db.exec("ALTER TABLE article ADD COLUMN publish_at TEXT NOT NULL DEFAULT ''");
  }
}
export function database(): DatabaseSync {
  if (globalStore.xmCmsDatabase) return globalStore.xmCmsDatabase;

  mkdirSync(mediaDirectory, { recursive: true });
  const db = new DatabaseSync(path.join(cmsDirectory, 'content.sqlite'));
  db.exec(SCHEMA);
  migrate(db);
  seedAdmin(db);
  globalStore.xmCmsDatabase = db;
  return db;
}

/**
 * 首次启动写入一个默认账号。账号密码可用环境变量指定，
 * 之后在后台「账号设置」里修改，不再依赖任何重置脚本。
 */
function seedAdmin(db: DatabaseSync) {
  const exists = db.prepare('SELECT username FROM admin LIMIT 1').get();
  if (exists) return;

  const username = process.env.CMS_ADMIN_USERNAME || 'admin';
  const password = process.env.CMS_ADMIN_PASSWORD || 'Xiaoma@2026';
  db.prepare('INSERT INTO admin (username, password_hash, updated_at) VALUES (?, ?, ?)').run(
    username,
    hashPassword(password),
    new Date().toISOString(),
  );
}
