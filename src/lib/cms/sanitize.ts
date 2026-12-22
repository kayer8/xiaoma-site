import sanitizeHtml from 'sanitize-html';

/** 允许保留的内联样式：排版相关，不含定位、层级、脚本类属性。 */
const SAFE_STYLES = {
  color: [/^#[0-9a-f]{3,8}$/i, /^rgba?\(/i, /^[a-z]+$/i],
  'background-color': [/^#[0-9a-f]{3,8}$/i, /^rgba?\(/i, /^[a-z]+$/i],
  'background-image': [/^url\(\s*['"]?https?:\/\//i],
  'font-size': [/^\d+(\.\d+)?(px|em|rem|pt|%)$/i],
  'font-weight': [/^\d{3}$/i, /^(normal|bold|bolder|lighter)$/i],
  'font-style': [/^(normal|italic|oblique)$/i],
  'font-family': [/^[\w\s,'"\-]+$/],
  'line-height': [/^\d+(\.\d+)?(px|em|rem|%)?$/i],
  'letter-spacing': [/^-?\d+(\.\d+)?(px|em|rem)$/i],
  'text-align': [/^(left|right|center|justify)$/i],
  'text-decoration': [/^(none|underline|line-through|overline)$/i],
  'text-indent': [/^-?\d+(\.\d+)?(px|em|rem)$/i],
  'text-shadow': [/^[^<>;]+$/],
  margin: [/^-?\d+(\.\d+)?(px|em|rem|%|auto)(\s+-?\d+(\.\d+)?(px|em|rem|%|auto)){0,3}$/i],
  'margin-top': [/^-?\d+(\.\d+)?(px|em|rem|%|auto)$/i],
  'margin-right': [/^-?\d+(\.\d+)?(px|em|rem|%|auto)$/i],
  'margin-bottom': [/^-?\d+(\.\d+)?(px|em|rem|%|auto)$/i],
  'margin-left': [/^-?\d+(\.\d+)?(px|em|rem|%|auto)$/i],
  padding: [/^-?\d+(\.\d+)?(px|em|rem|%)(\s+-?\d+(\.\d+)?(px|em|rem|%)){0,3}$/i],
  'padding-top': [/^-?\d+(\.\d+)?(px|em|rem|%)$/i],
  'padding-right': [/^-?\d+(\.\d+)?(px|em|rem|%)$/i],
  'padding-bottom': [/^-?\d+(\.\d+)?(px|em|rem|%)$/i],
  'padding-left': [/^-?\d+(\.\d+)?(px|em|rem|%)$/i],
  border: [/^[^<>;]+$/],
  'border-radius': [/^\d+(\.\d+)?(px|em|rem|%)$/i],
  'border-color': [/^#[0-9a-f]{3,8}$/i, /^rgba?\(/i, /^[a-z]+$/i],
  'border-width': [/^\d+(\.\d+)?(px|em|rem)$/i],
  'border-style': [/^(none|solid|dashed|dotted)$/i],
  width: [/^\d+(\.\d+)?(px|em|rem|%)$/i, /^auto$/i],
  'max-width': [/^\d+(\.\d+)?(px|em|rem|%)$/i, /^100%$/i],
  height: [/^\d+(\.\d+)?(px|em|rem|%)$/i, /^auto$/i],
  display: [/^(block|inline|inline-block|flex|table|table-cell|none)$/i],
  'vertical-align': [/^(top|middle|bottom|baseline)$/i],
  'box-sizing': [/^(border-box|content-box)$/i],
  'list-style': [/^[^<>;]+$/],
  'list-style-type': [/^(disc|circle|square|decimal|lower-alpha|upper-alpha)$/i],
  'white-space': [/^(normal|nowrap|pre-wrap|pre-line)$/i],
  'word-break': [/^(normal|break-all|keep-all)$/i],
};

/**
 * 文章正文清洗。
 *
 * 目标：保留从 135 编辑器 / 其他编辑器粘贴进来的排版（内联样式、section 结构、图片），
 * 同时剔除脚本、事件属性、定位与层级类样式，避免后台内容影响整页布局。
 */
export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      'p', 'br', 'hr', 'div', 'section', 'article', 'span',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'strong', 'b', 'em', 'i', 'u', 's', 'small', 'sub', 'sup', 'mark',
      'ul', 'ol', 'li',
      'blockquote', 'code', 'pre',
      'a', 'img', 'figure', 'figcaption',
      'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col',
    ],
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height', 'loading', 'style'],
      td: ['colspan', 'rowspan', 'style', 'width', 'align', 'valign'],
      th: ['colspan', 'rowspan', 'style', 'width', 'align', 'valign'],
      col: ['span', 'width'],
      '*': ['id', 'class', 'style', 'align'],
    },
    allowedStyles: { '*': SAFE_STYLES },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: { img: ['http', 'https'] },
    transformTags: {
      a: (tagName, attribs) => {
        const rel = attribs.target === '_blank' ? 'noopener noreferrer' : attribs.rel;
        return { tagName, attribs: { ...attribs, ...(rel ? { rel } : {}) } };
      },
      // 135 编辑器常用 section 包裹，保留其结构，仅补齐块级属性
      section: (tagName, attribs) => ({ tagName, attribs }),
    },
  });
}

/** 摘要兜底：正文缺失摘要时截取纯文本前 120 字。 */
export function summaryFromHtml(html: string): string {
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.slice(0, 120);
}
