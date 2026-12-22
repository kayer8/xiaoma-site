import { pinyin } from 'pinyin-pro';

const MAX_LENGTH = 40;

/**
 * 由标题生成地址：中文转拼音，英文保留，其余符号变成短横线。
 *
 * 用拼音而不是中文，是为了分享与二维码：中文地址在复制时会变成
 * `%E7%94%B5...` 形式，长度膨胀 8 倍，部分工具处理也不好。
 */
export function keywordSlug(title: string): string {
  const ascii = hasNonAscii(title) ? pinyin(title, { toneType: 'none', type: 'array' }).join(' ') : title;
  const cleaned = cleanTitle(ascii);
  if (cleaned) {
    const truncated = cleaned.slice(0, MAX_LENGTH).replace(/-+$/g, '');
    if (truncated) return truncated;
  }
  return `article-${new Date().toISOString().slice(0, 10)}-${Math.random().toString(16).slice(2, 10)}`;
}

function hasNonAscii(value: string): boolean {
  return /[^\x20-\x7E]/.test(value);
}

/** 只保留字母与数字，其余字符统一变成短横线。 */
function cleanTitle(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

/** 同名地址追加 -2、-3，保证唯一。 */
export function uniqueSlug(base: string, taken: Set<string>): string {
  if (!taken.has(base)) return base;
  for (let index = 2; index < 100; index += 1) {
    const candidate = `${base}-${index}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `${base}-${Date.now().toString(36)}`;
}

/** 路由参数里的地址可能仍是 percent-encoded，比较前统一解码。 */
export function normalizeRequestSlug(value: string): string {
  if (!value.includes('%')) return value;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** 判断地址是否已经是纯 ASCII（无需再转换）。 */
export function isAsciiSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug);
}
