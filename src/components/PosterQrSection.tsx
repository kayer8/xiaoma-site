import React from 'react';
import {
  BadgeCheck,
  BarChart3,
  Building2,
  Handshake,
  Palette,
  QrCode,
  Share2,
  Store,
} from 'lucide-react';

interface PosterQrSectionProps {
  onOpenConsult: (topic?: string) => void;
}

const SCENARIOS = [
  {
    icon: Building2,
    title: '展会展台',
    text: '展架与易拉宝印上二维码，客户扫码直接存档。',
  },
  {
    icon: Handshake,
    title: '线下拜访',
    text: '递出名片时亮码，对方当场打开，不必回去再搜。',
  },
  {
    icon: Store,
    title: '门店台卡',
    text: '前台摆放台卡，扫码查看产品与联系人。',
  },
  {
    icon: BadgeCheck,
    title: '工牌与物料',
    text: '工牌、宣传册与 PPT 尾页印码，随时被扫到。',
  },
  {
    icon: Share2,
    title: '朋友圈与群',
    text: '海报直接发图，好友长按识别即可进入名片。',
  },
  {
    icon: QrCode,
    title: '纸质名片',
    text: '名片正面或背面印码，纸电一体，扫码即看完整名片。',
  },
];

const HIGHLIGHTS = [
  {
    icon: Palette,
    title: '样式可配',
    text: '二维码有个人样式、企业样式与纯二维码可选，海报版式与配色可配置，企业版可统一分发。',
  },
  {
    icon: BarChart3,
    title: '来源可追踪',
    text: '扫码、转发与海报各渠道的访问分别统计，能看出哪张物料真正带来了客户。',
  },
];

/**
 * 名片海报与二维码：说明二维码的线上线下通用能力、六类使用场景与来源追踪。
 */
export const PosterQrSection: React.FC<PosterQrSectionProps> = ({ onOpenConsult }) => {
  return (
    <section id="poster-qr" className="py-16 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-sm font-medium text-[#1447E6] mb-2">名片海报与二维码</div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          导出名片海报与二维码：线上线下一码通用
        </h2>
        <p className="mt-3 max-w-[760px] text-base text-slate-600 leading-[1.75]">
          每张名片都能生成专属小程序码，扫码直接打开名片，不加好友、不用下载。支持多套海报样式，既能保存到相册发朋友圈，也能打印到工牌、台卡和展架上。同一个二维码线上转发、线下扫码都能用，打开的是同一张名片，来源还会分别计入数据看板。
        </p>

        <figure className="mt-8">
          <img
            src="/poster-qr-body.webp"
            alt="纯二维码与企业名片海报两种导出样式示意"
            width={1024}
            height={874}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full max-w-[760px]"
          />
        </figure>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
          {SCENARIOS.map((item) => {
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

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#1447E6]" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <button
            type="button"
            onClick={() => onOpenConsult('咨询名片海报与二维码样式配置')}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-[#1447E6] hover:text-[#1447E6] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
          >
            了解海报与二维码样式
          </button>
        </div>
      </div>
    </section>
  );
};
