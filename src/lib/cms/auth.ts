import 'server-only';
import { randomBytes } from 'node:crypto';
import { database, hashPassword, verifyPassword } from './db';

export const SESSION_COOKIE = 'xm_cms_session';
const SESSION_DAYS = 7;

interface AdminRow {
  username: string;
  password_hash: string;
}

/** 校验账号密码，成功返回会话 token。 */
export function login(username: string, password: string): string | null {
  const row = database()
    .prepare('SELECT username, password_hash FROM admin WHERE username = ?')
    .get(username) as unknown as AdminRow | undefined;
  if (!row || !verifyPassword(password, row.password_hash)) return null;

  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000).toISOString();
  database()
    .prepare('INSERT INTO session (token, username, expires_at) VALUES (?, ?, ?)')
    .run(token, row.username, expires);
  return token;
}

export function logout(token: string): void {
  database().prepare('DELETE FROM session WHERE token = ?').run(token);
}

/** 读取会话；过期会话顺手清理。 */
export function sessionUser(token: string | undefined): string | null {
  if (!token) return null;
  const row = database()
    .prepare('SELECT username, expires_at FROM session WHERE token = ?')
    .get(token) as unknown as { username: string; expires_at: string } | undefined;
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    database().prepare('DELETE FROM session WHERE token = ?').run(token);
    return null;
  }
  return row.username;
}

/** 修改密码：先校验旧密码，再写入新哈希，并踢掉其它会话。 */
export function changePassword(
  username: string,
  currentPassword: string,
  nextPassword: string,
): { ok: boolean; message?: string } {
  const row = database()
    .prepare('SELECT username, password_hash FROM admin WHERE username = ?')
    .get(username) as unknown as AdminRow | undefined;
  if (!row) return { ok: false, message: '账号不存在' };
  if (!verifyPassword(currentPassword, row.password_hash)) {
    return { ok: false, message: '当前密码不正确' };
  }
  if (nextPassword.length < 8) {
    return { ok: false, message: '新密码至少 8 位' };
  }

  database()
    .prepare('UPDATE admin SET password_hash = ?, updated_at = ? WHERE username = ?')
    .run(hashPassword(nextPassword), new Date().toISOString(), username);
  database().prepare('DELETE FROM session WHERE username = ?').run(username);
  return { ok: true };
}
