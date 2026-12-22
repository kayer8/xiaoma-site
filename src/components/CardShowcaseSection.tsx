import React, { useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Building2,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Play,
  QrCode,
  Share2,
} from 'lucide-react';
import { CARD_ZONES, CardZoneInfo } from '../data/siteData';

type ZoneId = CardZoneInfo['id'];

export const CardShowcaseSection: React.FC = () => {
  const [activeZone, setActiveZone] = useState<ZoneId>('header');
  const [cardToast, setCardToast] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const zoneRefs = useRef<Record<ZoneId, HTMLDivElement | null>>({
    header: null,
    contact: null,
    intro: null,
    footer: null,
  });
  const isProgrammaticScroll = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setCardToast(msg);
    window.setTimeout(() => {
      setCardToast((prev) => (prev === msg ? null : prev));
    }, 2000);
  };

  const handleSelectZone = (zoneId: ZoneId) => {
    setActiveZone(zoneId);
    const container = scrollContainerRef.current;
    const target = zoneRefs.current[zoneId];
    if (!container || !target) return;

    isProgrammaticScroll.current = true;
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current);
    }

    const offsetTop = target.offsetTop - 12;
    container.scrollTo({
      top: Math.max(0, offsetTop),
      behavior: 'smooth',
    });

    scrollTimerRef.current = window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 550);
  };

  const handleManualScroll = () => {
    if (isProgrammaticScroll.current) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollTop = container.scrollTop;
    const maxScroll = container.scrollHeight - container.clientHeight;

    if (maxScroll > 0 && scrollTop >= maxScroll - 24) {
      setActiveZone('footer');
      return;
    }

    const order: ZoneId[] = ['header', 'contact', 'intro', 'footer'];
    let closest: ZoneId = 'header';
    let minDist = Infinity;

    for (const id of order) {
      const el = zoneRefs.current[id];
      if (!el) continue;
      const dist = Math.abs(el.offsetTop - 24 - scrollTop);
      if (dist < minDist) {
        minDist = dist;
        closest = id;
      }
    }
    setActiveZone(closest);
  };

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const currentZoneMeta = CARD_ZONES.find((z) => z.id === activeZone) || CARD_ZONES[0];

  return (
    <section id="card-showcase" className="py-16 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <div className="text-sm font-medium text-[#1447E6] mb-2">名片完整展示</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            一张优质的电子名片到底由什么构成？
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            小马名片通由四个区域组成：头部身份区让客户 3 秒记住你是谁，联系区把电话、微信、邮箱、地址排成一排方便一键拨号联系和导航，介绍区用企业简介、产品服务、案例和视频说清你能做什么，底部功能区负责存入通讯录、生成和转发分享海报。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 4 Zone Interactive Controls */}
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs text-slate-500">
              点击左侧分区，右侧预览会自动定位到对应位置；也可以直接上下滑动右侧名片。
            </p>
            {CARD_ZONES.map((zone) => {
              const isActive = zone.id === activeZone;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelectZone(zone.id)}
                  className={`w-full text-left rounded-xl border p-4 sm:p-5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                    isActive
                      ? 'border-[#1447E6] bg-[#EFF4FF]/65 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-sm font-mono-num font-semibold ${
                          isActive ? 'text-[#1447E6]' : 'text-slate-400'
                        }`}
                      >
                        {zone.index}
                      </span>
                      <span className="text-base font-semibold text-slate-900">{zone.title}</span>
                      <span className="text-xs text-slate-500 hidden sm:inline">
                        · {zone.subtitle}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-medium shrink-0 ${
                        isActive ? 'text-[#1447E6]' : 'text-slate-400'
                      }`}
                    >
                      {isActive ? '正在查看' : '点击定位'}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{zone.description}</p>

                  {isActive && (
                    <div className="mt-3 pt-3 border-t border-[#1447E6]/15 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-700">
                      {zone.highlights.map((hl) => (
                        <span key={hl} className="inline-flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#1447E6] shrink-0" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Scrollable Mini-Program Business Card Preview */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[390px] rounded-2xl border border-slate-200 bg-slate-100 p-2.5 shadow-sm">
              {/* Simulated WeChat Mini Program Top Capsule Bar */}
              <div className="bg-white rounded-t-xl border-b border-slate-100 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-800">小马名片通</span>
                  <span className="text-[11px] text-slate-400">· {currentZoneMeta.title}</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200 text-[11px] text-slate-500">
                  <span>•••</span>
                  <span className="w-[1px] h-3 bg-slate-200" aria-hidden="true" />
                  <span>◎</span>
                </div>
              </div>

              {/* Scrollable Card Body */}
              <div className="relative bg-slate-50 rounded-b-xl overflow-hidden">
                {cardToast && (
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-md bg-slate-900/90 text-white text-xs whitespace-nowrap shadow-md">
                    {cardToast}
                  </div>
                )}

                <div
                  ref={scrollContainerRef}
                  onScroll={handleManualScroll}
                  className="card-preview-scroll h-[540px] overflow-y-auto p-3.5 space-y-3.5 relative"
                >
                  {/* ZONE 1: 头部名片 */}
                  <div
                    ref={(el) => {
                      zoneRefs.current.header = el;
                    }}
                    className={`rounded-xl bg-white border overflow-hidden transition-all duration-300 origin-center ${
                      activeZone === 'header'
                        ? 'border-[#1447E6] ring-2 ring-[#1447E6]/20 scale-[1.01] shadow-sm'
                        : 'border-slate-200/80 opacity-95'
                    }`}
                  >
                    <div className="relative h-28 bg-[#0B1F5B] overflow-hidden">
                      <img
                        src="/images/industry-architecture-cover.webp"
                        alt="建筑行业电子名片封面示例"
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                      <div className="absolute top-2.5 right-2.5 bg-white/95 text-[#1447E6] text-[11px] font-medium px-2 py-0.5 rounded">
                        01 · 头部名片
                      </div>
                      <div className="absolute bottom-2.5 left-3.5 text-white text-xs font-medium">
                        华筑数字科技有限公司
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-bold text-slate-900">林致远</span>
                            <span className="text-xs font-medium text-[#1447E6]">企业方案总监</span>
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            华筑数字科技有限公司 · 企业业务部
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-[#1447E6] text-white font-semibold text-lg flex items-center justify-center shrink-0">
                          林
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                        专注企业数字化交付与工程行业信息化方案，欢迎随时通过微信与我交流。
                      </p>
                    </div>
                  </div>

                  {/* ZONE 2: 联系区 */}
                  <div
                    ref={(el) => {
                      zoneRefs.current.contact = el;
                    }}
                    className={`rounded-xl bg-white border p-4 transition-all duration-300 origin-center ${
                      activeZone === 'contact'
                        ? 'border-[#1447E6] ring-2 ring-[#1447E6]/20 scale-[1.01] shadow-sm'
                        : 'border-slate-200/80 opacity-95'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-slate-900">联系方式</span>
                      <span className="text-[11px] font-medium text-[#1447E6]">02 · 联系区</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Phone className="w-3.5 h-3.5 text-[#1447E6] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[11px] text-slate-400">手机号码</div>
                            <div className="text-xs font-medium text-slate-800 font-mono-num">
                              138-0013-8420
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => showToast('示例操作：唤起拨号 138-0013-8420')}
                          className="px-2.5 py-1 text-[11px] font-medium text-[#1447E6] bg-[#EFF4FF] hover:bg-[#DBEAFE] rounded transition-colors shrink-0"
                        >
                          拨打
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Copy className="w-3.5 h-3.5 text-[#1447E6] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[11px] text-slate-400">微信号</div>
                            <div className="text-xs font-medium text-slate-800 font-mono-num">
                              linzy_arch
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => showToast('示例操作：已复制微信号')}
                          className="px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors shrink-0"
                        >
                          复制
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Mail className="w-3.5 h-3.5 text-[#1447E6] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[11px] text-slate-400">企业邮箱</div>
                            <div className="text-xs font-medium text-slate-800 font-mono-num truncate">
                              lin.zy@huazhu-tech.cn
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => showToast('示例操作：已复制企业邮箱')}
                          className="px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors shrink-0"
                        >
                          复制
                        </button>
                      </div>

                      <div className="flex items-start gap-2.5 pt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#1447E6] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[11px] text-slate-400">办公地址</div>
                          <div className="text-xs text-slate-700 leading-snug">
                            上海市徐汇区漕河泾开发区软件大厦 A 座 12 层
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ZONE 3: 介绍区 */}
                  <div
                    ref={(el) => {
                      zoneRefs.current.intro = el;
                    }}
                    className={`rounded-xl bg-white border p-4 space-y-4 transition-all duration-300 origin-center ${
                      activeZone === 'intro'
                        ? 'border-[#1447E6] ring-2 ring-[#1447E6]/20 scale-[1.01] shadow-sm'
                        : 'border-slate-200/80 opacity-95'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">企业与业务展示</span>
                      <span className="text-[11px] font-medium text-[#1447E6]">03 · 介绍区</span>
                    </div>

                    {/* Sub-block: 公司介绍 */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 mb-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#1447E6]" />
                        <span>公司介绍</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        成立于上海，专注于大型商业建筑与工业园区项目的智能化集成实施，具备工程勘测、方案设计到现场运维的完整交付团队。
                      </p>
                    </div>

                    {/* Sub-block: 产品与服务 */}
                    <div className="pt-3 border-t border-slate-100">
                      <div className="text-xs font-semibold text-slate-800 mb-2">产品与服务</div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg border border-slate-200 p-2.5 bg-slate-50/70">
                          <div className="text-xs font-medium text-slate-900">工程深化设计</div>
                          <div className="mt-1 text-[11px] text-slate-500">BIM 建模与节点出图</div>
                        </div>
                        <div className="rounded-lg border border-slate-200 p-2.5 bg-slate-50/70">
                          <div className="text-xs font-medium text-slate-900">智能建造管理</div>
                          <div className="mt-1 text-[11px] text-slate-500">进度协同与质检留痕</div>
                        </div>
                      </div>
                    </div>

                    {/* Sub-block: 项目案例与视频 */}
                    <div className="pt-3 border-t border-slate-100">
                      <div className="text-xs font-semibold text-slate-800 mb-2">视频与案例展示</div>
                      <div className="relative rounded-lg overflow-hidden border border-slate-200 h-28 bg-slate-900">
                        <img
                          src="/images/industry-manufacturing-cover.webp"
                          alt="制造业项目案例展示缩略图"
                          width={800}
                          height={450}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                          <button
                            type="button"
                            onClick={() => showToast('示例操作：在小程序内播放介绍视频')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-medium shadow-sm hover:bg-white transition-colors"
                          >
                            <Play className="w-3.5 h-3.5 text-[#1447E6] fill-[#1447E6]" />
                            <span>播放项目实拍短片</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ZONE 4: 底部功能区 */}
                  <div
                    ref={(el) => {
                      zoneRefs.current.footer = el;
                    }}
                    className={`rounded-xl bg-white border p-4 transition-all duration-300 origin-center ${
                      activeZone === 'footer'
                        ? 'border-[#1447E6] ring-2 ring-[#1447E6]/20 scale-[1.01] shadow-sm'
                        : 'border-slate-200/80 opacity-95'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-slate-900">快捷操作栏</span>
                      <span className="text-[11px] font-medium text-[#1447E6]">04 · 底部功能区</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => showToast('示例操作：一键存入手机通讯录')}
                        className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#1447E6] text-white text-xs font-medium hover:bg-[#1039B8] transition-colors"
                      >
                        <BookmarkPlus className="w-4 h-4" />
                        <span>存通讯录</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => showToast('示例操作：转发给微信好友或群聊')}
                        className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 transition-colors"
                      >
                        <Share2 className="w-4 h-4 text-[#1447E6]" />
                        <span>转发名片</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => showToast('示例操作：生成带小程序码的名片海报')}
                        className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 transition-colors"
                      >
                        <QrCode className="w-4 h-4 text-[#1447E6]" />
                        <span>生成海报</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 text-xs text-slate-500 flex items-center gap-2">
              <span>提示：支持在手机框内手动上下滚动，或点击左侧分区自动定位</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
