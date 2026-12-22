import React from 'react';
import { ArrowRight, Building2 } from 'lucide-react';

interface HeroSectionProps {
  onLearnMore: () => void;
  onOpenConsult: () => void;
}

/** 首屏：品牌定位、关键词文案与产品视觉。 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onLearnMore, onOpenConsult }) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F5F8FF]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          <div className="relative z-10 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1447E6] mb-4">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>微信小程序电子名片 · 个人版 / 企业版</span>
            </div>

            <h1 className="text-[clamp(1.4rem,3.1vw,2.4rem)] font-bold tracking-tight text-slate-900 leading-[1.28]">
              <span className="block">专业好看的电子名片制作小程序</span>
              <span className="block">个人名片、企业名片一站式管理</span>
            </h1>

            <p className="mt-5 max-w-[650px] text-base sm:text-[17px] text-slate-600 leading-[1.7]">
              小马名片通把联系方式、公司介绍、产品服务、项目案例和视频，装进一张可以微信转发的数字名片。打开即看，不用下载
              App；发给客户，谁看过、看了多久，你都能看到。
            </p>

            <div className="mt-6 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 max-w-[680px] text-[13px] text-slate-600">
              <div>
                · <span className="font-medium text-slate-800">名片制作</span>：3 分钟生成可转发的电子名片
              </div>
              <div>
                · <span className="font-medium text-slate-800">名片模板</span>：多套样式随时切换，支持纸质名片
              </div>
              <div>
                · <span className="font-medium text-slate-800">微信名片</span>：小程序打开即用，可转发可扫码
              </div>
              <div>
                · <span className="font-medium text-slate-800">企业名片</span>：成员名片与席位统一管理
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1447E6] hover:bg-[#1039B8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
              >
                <span>微信咨询</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-[#1447E6] hover:text-[#1447E6] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
              >
                预览名片效果
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/hero-visual.webp"
              alt="小马名片通界面示意：个人电子名片、企业名片管理与数据追踪"
              width={864}
              height={1152}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
