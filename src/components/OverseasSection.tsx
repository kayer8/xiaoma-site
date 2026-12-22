import React from 'react';
import { ArrowRight, Globe2, Languages, Link2, MessageCircle } from 'lucide-react';

interface OverseasSectionProps {
  onOpenConsult: (topic?: string) => void;
}

const CAPABILITIES = [
  {
    icon: Globe2,
    title: 'H5 全网通用',
    text: '浏览器直接打开，无需安装微信，链接可放进邮件、社媒与广告投放。',
  },
  {
    icon: Languages,
    title: '多语言切换',
    text: '同一张名片可按客户语言呈现，跨语种沟通不再依赖人工翻译。',
  },
  {
    icon: MessageCircle,
    title: '即时联系方式',
    text: 'WhatsApp 与企业邮箱一键触达，客户不必先加好友。',
  },
  {
    icon: Link2,
    title: '海外社媒主页',
    text: '名片可挂载海外社媒账号，客户顺路了解公司，快速建立信任。',
  },
];

/**
 * 出海场景：面向海外客户的电子名片，强调 H5 通用、多语言与海外触达方式。
 */
export const OverseasSection: React.FC<OverseasSectionProps> = ({ onOpenConsult }) => {
  return (
    <section id="overseas" className="py-16 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-sm font-medium text-[#1447E6] mb-2">出海场景</div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          出海名片：面向海外客户的电子名片，多语言沟通无障碍
        </h2>
        <p className="mt-3 max-w-[760px] text-base text-slate-600 leading-[1.75]">
          H5 电子名片，海外客户无需安装微信，任何人点开链接都能看。支持多语言切换，同一张名片可按客户语言呈现，打破跨语种沟通障碍。WhatsApp、企业邮箱一秒触达，名片可挂载海外社媒账号，瞬间建立信任感。
        </p>

        <figure className="mt-8">
          <img
            src="/bilingual-body.webp"
            alt="同一张电子名片的中文和英文页面示意"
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

        <div className="mt-10">
          <button
            type="button"
            onClick={() => onOpenConsult('咨询出海名片与多语言名片方案')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-[#1447E6] hover:text-[#1447E6] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
          >
            <span>咨询出海名片方案</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
