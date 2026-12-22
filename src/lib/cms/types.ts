export type ArticleStatus = 'draft' | 'published';

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  html: string;
  category: string;
  author: string;
  cover: string;
  keywords: string;
  status: ArticleStatus;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  /** 是否置顶：置顶文章在新闻列表中最先展示。 */
  pinned: boolean;
  /** 定时发布时间（ISO 字符串），为空表示立即发布。 */
  publishAt: string;
}

export type ArticleInput = Omit<
  Article,
  'id' | 'createdAt' | 'updatedAt' | 'publishedAt'
> & {
  id?: string;
};

export const ARTICLE_CATEGORIES = [
  '使用教程',
  '名片知识',
  '企业名片',
  '营销实战',
  '产品动态',
] as const;

export const EMPTY_ARTICLE: ArticleInput = {
  title: '',
  slug: '',
  summary: '',
  html: '',
  category: ARTICLE_CATEGORIES[0],
  author: '小马名片通内容团队',
  cover: '',
  keywords: '',
  status: 'draft',
  seoTitle: '',
  seoDescription: '',
  pinned: false,
  publishAt: '',
};

export interface MediaItem {
  id: string;
  filename: string;
  mime: string;
  size: number;
  width: number;
  height: number;
  createdAt: string;
}
