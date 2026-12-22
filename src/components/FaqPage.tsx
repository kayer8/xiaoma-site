import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, FaqItem } from '../data/siteData';

interface FaqPageProps {
  onBackHome: () => void;
  onOpenConsult: (topic?: string) => void;
}

const CATEGORIES: ('全部' | FaqItem['category'])[] = [
  '全部',
  '基础使用',
  '名片展示',
  '企业团队与席位',
  '数据统计',
  '费用与咨询',
];

export const FaqPage: React.FC<FaqPageProps> = ({ onBackHome, onOpenConsult }) => {
  const [category, setCategory] = useState<'全部' | FaqItem['category']>('全部');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'faq-1': true });

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = category === '全部' || item.category === category;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="min-h-[75vh] bg-[#F8FAFC] py-10 lg:py-16">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        {/* Top Back Navigation */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#1447E6] transition-colors py-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-[#1447E6]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回小马名片通首页</span>
          </button>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="text-sm font-medium text-[#1447E6] mb-2">帮助中心 · 常见问题</div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
            小马名片通常见问题解答
          </h1>
          <p className="mt-3 text-base text-slate-600">
            涵盖小程序使用、名片内容组合、企业席位计费、离职处理与访问数据说明。
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-6 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索问题关键词，例如：免费席位、离职、通讯录、数据..."
              className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#1447E6] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="问题分类筛选">
            {CATEGORIES.map((cat) => {
              const isActive = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                    isActive
                      ? 'bg-[#1447E6] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ List */}
        {filteredFaqs.length > 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
            {filteredFaqs.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              return (
                <div key={item.id} className="px-5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-start justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-[#1447E6]"
                  >
                    <div>
                      <div className="text-xs text-slate-400 mb-1">{item.category}</div>
                      <div className="text-base font-semibold text-slate-900 group-hover:text-[#1447E6] transition-colors">
                        {item.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1447E6]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-600 leading-relaxed pr-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <div className="text-base font-medium text-slate-900">未找到匹配的问题</div>
            <p className="mt-1.5 text-sm text-slate-500">
              您可以尝试更换搜索关键词，或直接通过微信联系客服为您解答。
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('全部');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                重置筛选
              </button>
              <button
                type="button"
                onClick={() => onOpenConsult('在常见问题页面咨询客服')}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1447E6] hover:bg-[#1039B8] rounded-lg transition-colors"
              >
                微信咨询客服
              </button>
            </div>
          </div>
        )}

        {/* Bottom Direct Help Box */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">还有其他企业接入或功能疑问？</h2>
            <p className="mt-1 text-sm text-slate-600">
              欢迎直接添加客服微信进行一对一沟通，获取席位规则与使用协助。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenConsult('常见问题页底部咨询')}
            className="px-5 py-2.5 rounded-lg bg-[#1447E6] hover:bg-[#1039B8] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            微信咨询
          </button>
        </div>
      </div>
    </main>
  );
};
