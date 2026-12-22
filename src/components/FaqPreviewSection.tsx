import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

interface FaqPreviewSectionProps {
  onOpenFaqPage: () => void;
  onOpenConsult: (topic?: string) => void;
}

export const FaqPreviewSection: React.FC<FaqPreviewSectionProps> = ({
  onOpenFaqPage,
  onOpenConsult,
}) => {
  const featuredFaqs = FAQ_ITEMS.filter((item) => item.featuredOnHome);
  const [openId, setOpenId] = useState<string>(featuredFaqs[0]?.id || '');

  return (
    <section id="faq-preview" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols: Heading + CTA to dedicated FAQ page + Direct Consult */}
          <div className="lg:col-span-5">
            <div className="text-sm font-medium text-[#1447E6] mb-2">常见问题</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              开始使用前，你可能关心的问题
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              这里整理了关于名片展示内容、免费席位规则、员工离职处理及数据查看的高频疑问。
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenFaqPage}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#1447E6] hover:text-[#1447E6] text-sm font-medium text-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1447E6]"
              >
                <span>查看更多常见问题</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenConsult('产品功能或企业使用问题咨询')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1447E6] hover:bg-[#1039B8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1447E6]"
              >
                <span>微信咨询客服</span>
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Accordion */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {featuredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-4 text-left flex items-center justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-[#1447E6] rounded-md"
                  >
                    <span className="text-base font-medium text-slate-900 group-hover:text-[#1447E6] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1447E6]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 pr-6 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
