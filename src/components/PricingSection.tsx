import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/siteData';

interface PricingSectionProps {
  onOpenConsult: (topic?: string) => void;
}

const INCLUDED_CAPABILITIES = [
  '微信小程序电子名片创建与微信分享',
  '企业抬头、简介、产品与案例模板统一管理',
  '管理员录入员工、移出离职成员与释放席位',
  '名片受访次数、来源分布与行为足迹数据统计',
];

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenConsult }) => {
  const [selectedTierId, setSelectedTierId] = useState<string>('seat-20');
  const selectedTier = PRICING_TIERS.find((t) => t.id === selectedTierId) || PRICING_TIERS[2];

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <div className="text-sm font-medium text-[#1447E6] mb-2">企业席位与价格</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              企业名片基础版 5 人免费使用，按团队使用席位梯度计费
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              个人可免费创建与分享基础电子名片；企业团队默认享有 5 个免费基础席位，随着成员增加可按年订阅对应人数方案。
            </p>
          </div>
          <div className="text-xs sm:text-sm text-slate-600 bg-white border border-slate-200 rounded-lg px-4 py-2.5 shrink-0">
            企业名片基础版免费席位：<strong className="text-[#1447E6] font-mono-num">5 人</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Clear Comparison Table */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 grid grid-cols-12 text-xs font-semibold text-slate-500">
              <span className="col-span-4">企业席位规模</span>
              <span className="col-span-3">年度费用</span>
              <span className="col-span-5 text-right">单席位成本 / 说明</span>
            </div>

            <div className="divide-y divide-slate-100">
              {PRICING_TIERS.map((tier) => {
                const isSelected = tier.id === selectedTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`w-full text-left px-5 py-4 grid grid-cols-12 items-center transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1447E6] ${
                      isSelected ? 'bg-[#EFF4FF]/70' : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <div className="col-span-4 flex items-center gap-2.5">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-[#1447E6] bg-[#1447E6]' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <div>
                        <div className="text-sm sm:text-base font-semibold text-slate-900 font-mono-num">
                          {tier.seatsLabel}
                        </div>
                        {tier.isPopular && (
                          <div className="text-[11px] font-medium text-[#1447E6]">常见团队选择</div>
                        )}
                      </div>
                    </div>

                    <div className="col-span-3">
                      <span
                        className={`text-base sm:text-lg font-bold font-mono-num ${
                          tier.isFree ? 'text-emerald-700' : isSelected ? 'text-[#1447E6]' : 'text-slate-900'
                        }`}
                      >
                        {tier.priceText}
                      </span>
                      {!tier.isFree && <span className="text-xs text-slate-500 ml-1">/ 年</span>}
                    </div>

                    <div className="col-span-5 text-right text-xs text-slate-500 font-mono-num">
                      {tier.perSeatNote}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Selected Tier Summary & Consultation Card */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <div className="pb-5 border-b border-slate-100">
              <div className="text-xs font-medium text-[#1447E6]">当前选中方案</div>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-bold text-slate-900 font-mono-num">
                  {selectedTier.seatsLabel}席位方案
                </h3>
                <div className="text-right">
                  <span className="text-2xl font-bold text-[#1447E6] font-mono-num">
                    {selectedTier.priceText}
                  </span>
                  {!selectedTier.isFree && <span className="text-xs text-slate-500 ml-1">/ 年</span>}
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                适用范围：{selectedTier.suitableFor}（{selectedTier.perSeatNote}）
              </p>
            </div>

            <div className="py-5 space-y-3">
              <div className="text-xs font-semibold text-slate-800">方案包含能力</div>
              {INCLUDED_CAPABILITIES.map((cap) => (
                <div key={cap} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <Check className="w-4 h-4 text-[#1447E6] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onOpenConsult(`咨询「${selectedTier.seatsLabel}」企业席位方案（${selectedTier.priceText}/年）`)
                }
                className="w-full py-3 px-5 rounded-lg bg-[#1447E6] hover:bg-[#1039B8] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
              >
                <span>咨询该席位方案</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-slate-500 leading-relaxed">
                关于席位中途扩容、跨档位补差价规则或对公付款开票说明，欢迎添加客服微信咨询确认。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
