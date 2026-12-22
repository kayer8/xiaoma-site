import React from 'react';
import { ArrowRight, Code2, Globe2, Palette, Server } from 'lucide-react';

interface PrivateDeploymentSectionProps {
  onOpenConsult: (topic?: string) => void;
}

const CAPABILITIES = [
  {
    icon: Server,
    title: '私有云 / 专有云 / 本地机房',
    text: '系统与名片数据部署在企业自有环境，数据不出内网。',
  },
  {
    icon: Palette,
    title: '独家定制设计',
    text: '企业主页、VI 与 UI 设计贴合品牌调性，界面不出现第三方标识。',
  },
  {
    icon: Code2,
    title: '功能定制开发',
    text: '按业务需要定制内容模块、页面结构与数据看板。',
  },
  {
    icon: Globe2,
    title: '品牌自主掌控',
    text: '域名、LOGO 与视觉规范由企业定义，对外呈现统一品牌形象。',
  },
];

/**
 * 私有化部署：说明部署形态、定制能力与品牌数据归属。
 */
export const PrivateDeploymentSection: React.FC<PrivateDeploymentSectionProps> = ({
  onOpenConsult,
}) => {
  return (
    <section
      id="private-deployment"
      className="py-16 lg:py-24 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-sm font-medium text-[#1447E6] mb-2">私有化部署</div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          私有化部署电子名片系统，定制企业专属名片小程序
        </h2>
        <p className="mt-3 max-w-[760px] text-base text-slate-600 leading-[1.75]">
          支持私有云、专有云与本地机房部署，系统与数据都放在企业自己的环境里。企业主页、VI 与 UI
          按品牌调性独家设计，功能按业务定制开发，品牌与数据由企业完全掌控。
        </p>

        <figure className="mt-8">
          <img
            src="/private-deploy-body.webp"
            alt="私有化部署示意：多端接入、企业专属名片服务与企业自有安全环境"
            width={1344}
            height={606}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full max-w-[1000px]"
          />
        </figure>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title}>
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#1447E6]" />
                  <span className="text-sm font-semibold text-slate-900">{item.title}</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenConsult('咨询企业名片系统私有化部署与定制方案')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1447E6] hover:bg-[#1039B8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
          >
            <span>预约私有化方案咨询</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-xs text-slate-500">
            交付范围、实施周期与报价，按企业实际环境单独评估
          </span>
        </div>
      </div>
    </section>
  );
};
