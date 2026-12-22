import React, { useState } from 'react';
import { ChevronRight, Mail, MapPin, Phone, Play, Share2 } from 'lucide-react';
import { INDUSTRIES, IndustryKey } from '../data/siteData';

/**
 * 行业名片模板演示：切换行业查看已配置好的名片组合。
 */
export const IndustryShowcaseSection: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>('architecture');
  const [activeModuleId, setActiveModuleId] = useState<string>('company');

  const current = INDUSTRIES.find((item) => item.key === selectedIndustry) || INDUSTRIES[0];

  return (
    <section id="industry-showcase" className="bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="mb-8">
          <h2 className="text-[clamp(1.3rem,2.2vw,1.7rem)] font-bold tracking-tight text-slate-900 leading-[1.35]">
            深度定制各个行业名片模板，一键配置成企业专属微官网
          </h2>
          <p className="mt-3 max-w-[780px] text-sm sm:text-base text-slate-600 leading-[1.75]">
            平台提供建筑工程、能源、制造业、生物医药等行业的名片模板，由资深设计师打磨。版式、配色与内容结构贴合行业风格和叙事逻辑，选用后更换文案素材即可极速上线专属微官网。
          </p>
        </div>

        {/* Industry Switcher */}
        <div className="mb-5">
          <div className="text-xs font-medium text-slate-500 mb-2.5">
            点击切换行业 · 查看已配置好的名片组合方式
          </div>
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100/90 border border-slate-200/80 rounded-lg"
            role="tablist"
            aria-label="行业示例切换"
          >
            {INDUSTRIES.map((industry) => {
              const isActive = industry.key === selectedIndustry;
              return (
                <button
                  key={industry.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedIndustry(industry.key);
                    setActiveModuleId('company');
                  }}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  style={isActive ? { color: industry.accentHex } : undefined}
                >
                  {industry.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Composition Stage: Card (Left) + Modular Content Blocks (Right) */}
        <div className="relative rounded-xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Left inside visual: Floating Electronic Business Card */}
            <div className="md:col-span-6 flex flex-col justify-center">
              <div className="animate-card-float rounded-xl border border-slate-200 bg-white overflow-hidden shadow-md">
                {/* Top Cover Banner */}
                <div className="relative h-28 overflow-hidden bg-slate-900">
                  <img
                    src={current.coverImage}
                    alt={`${current.name}企业封面示例`}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90 transition-opacity duration-300"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-white">
                    <span className="text-xs font-medium tracking-tight truncate">
                      {current.person.company}
                    </span>
                  </div>
                </div>

                {/* Card Identity & Contact Body */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-slate-900">
                          {current.person.name}
                        </span>
                        <span className="text-xs text-slate-500">{current.person.role}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {current.person.motto}
                      </p>
                    </div>
                    <div
                      className="w-11 h-11 rounded-lg text-white font-semibold text-base flex items-center justify-center shrink-0"
                      style={{ backgroundColor: current.accentHex }}
                    >
                      {current.person.initials}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono-num">{current.person.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate font-mono-num">{current.person.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{current.person.city}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-md"
                      style={{
                        backgroundColor: current.accentSoftBg,
                        color: current.accentHex,
                      }}
                    >
                      已组合 4 个内容模块
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Share2 className="w-3 h-3" />
                      微信转发
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right inside visual: Modular Content Blocks */}
            <div className="md:col-span-6 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                <span>名片扩展模块（按需搭配）</span>
                <span style={{ color: current.accentHex }} className="font-medium">
                  {current.name}
                </span>
              </div>

              {current.modules.map((mod, idx) => {
                const isSelected = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`group w-full text-left rounded-lg border p-3 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                      isSelected
                        ? 'bg-white shadow-xs translate-x-1'
                        : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: current.accentHex,
                            backgroundColor: current.accentSoftBg,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[11px] font-mono-num font-semibold"
                          style={{ color: isSelected ? current.accentHex : '#64748B' }}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">{mod.label}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
                        {mod.id === 'video' && <Play className="w-3 h-3" />}
                        <span>{mod.meta}</span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isSelected ? 'translate-x-0.5' : ''
                          }`}
                          style={{ color: isSelected ? current.accentHex : '#94A3B8' }}
                        />
                      </div>
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-700 truncate">
                      {mod.summary}
                    </div>
                    {isSelected && (
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{mod.detail}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
