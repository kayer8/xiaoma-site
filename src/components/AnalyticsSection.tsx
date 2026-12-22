import React, { useState } from 'react';
import { ANALYTICS_DATA, FOOTPRINT_EVENTS, TimeRangeKey } from '../data/siteData';

const TIME_RANGES: { key: TimeRangeKey; label: string }[] = [
  { key: '7d', label: '最近 7 天' },
  { key: '30d', label: '最近 30 天' },
  { key: '90d', label: '最近 90 天' },
];

export const AnalyticsSection: React.FC = () => {
  const [range, setRange] = useState<TimeRangeKey>('7d');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const dataset = ANALYTICS_DATA[range];
  const points = dataset.trend;

  // SVG chart geometry
  const width = 620;
  const height = 220;
  const padLeft = 40;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxVisits = Math.max(...points.map((p) => p.visits));
  const yCeiling = Math.ceil(maxVisits * 1.18);

  const coords = points.map((p, i) => {
    const x = padLeft + (i / Math.max(1, points.length - 1)) * innerW;
    const yVisit = padTop + innerH - (p.visits / yCeiling) * innerH;
    const ySave = padTop + innerH - ((p.saves * 4) / yCeiling) * innerH;
    return { ...p, x, yVisit, ySave };
  });

  const visitLinePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.yVisit.toFixed(1)}`)
    .join(' ');

  const visitAreaPath = `${visitLinePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    padTop + innerH
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const saveLinePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.ySave.toFixed(1)}`)
    .join(' ');

  const focusedPoint = hoverIdx !== null ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <section id="analytics" className="py-16 lg:py-24 bg-[#09142E] text-white border-b border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header & Range Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-sm font-medium text-[#60A5FA] mb-2">访问数据分析</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              名片访问趋势与访客行为，一目了然
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              记录名片被打开、停留浏览、切换模块与保存通讯录的整体数据变化，帮助个人与团队了解名片内容受关注情况。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs text-slate-400">示例数据看板 · 数值仅作功能示意</span>
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-700/80"
              role="tablist"
              aria-label="统计周期切换"
            >
              {TIME_RANGES.map((item) => {
                const isActive = item.key === range;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setRange(item.key);
                      setHoverIdx(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA] ${
                      isActive
                        ? 'bg-[#1447E6] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Core KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-5">
            <div className="text-xs text-slate-400">受访次数（{dataset.label}）</div>
            <div className="mt-2 text-2xl sm:text-3xl font-semibold text-white font-mono-num">
              {dataset.kpis.totalVisits}
            </div>
            <div className="mt-1.5 text-xs text-slate-400">含微信转发与扫码打开</div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-5">
            <div className="text-xs text-slate-400">今日新增访问</div>
            <div className="mt-2 text-2xl sm:text-3xl font-semibold text-white font-mono-num">
              {dataset.kpis.todayNewVisits}
            </div>
            <div className="mt-1.5 text-xs text-slate-400">当日名片页面浏览次数</div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-5">
            <div className="text-xs text-slate-400">平均停留时间</div>
            <div className="mt-2 text-2xl sm:text-3xl font-semibold text-white font-mono-num">
              {dataset.kpis.avgDuration}
            </div>
            <div className="mt-1.5 text-xs text-slate-400">单次打开平均浏览时长</div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-5">
            <div className="text-xs text-slate-400">保存通讯录次数</div>
            <div className="mt-2 text-2xl sm:text-3xl font-semibold text-[#60A5FA] font-mono-num">
              {dataset.kpis.savedContacts}
            </div>
            <div className="mt-1.5 text-xs text-slate-400">访客触发存入通讯录操作</div>
          </div>
        </div>

        {/* Main Telemetry Grid: Trend Chart + Source Breakdown & Footprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Interactive Trend Chart */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0F1E42] p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-base font-semibold text-white">访问与保存通讯录趋势</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  移动指针至曲线节点可查看对应时段示意数据
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-[2px] bg-[#3B82F6] inline-block" aria-hidden="true" />
                  受访次数
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-[2px] bg-[#38BDF8] inline-block" aria-hidden="true" />
                  保存通讯录（×4 比例示意）
                </span>
              </div>
            </div>

            {/* Active Readout Bar */}
            <div className="mb-3 rounded-lg bg-slate-900/70 border border-slate-800 px-3.5 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-400 font-mono-num">时段：{focusedPoint.date}</span>
              <div className="flex items-center gap-5 font-mono-num">
                <span>
                  受访次数：<strong className="text-white">{focusedPoint.visits}</strong>
                </span>
                <span>
                  保存通讯录：<strong className="text-[#38BDF8]">{focusedPoint.saves}</strong>
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-auto min-w-[440px]"
                role="img"
                aria-label={`${dataset.label}名片访问趋势折线图`}
              >
                <defs>
                  <linearGradient id="visitAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1447E6" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#1447E6" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[0.25, 0.5, 0.75, 1].map((ratio) => {
                  const yPos = padTop + innerH * (1 - ratio);
                  const val = Math.round(yCeiling * ratio);
                  return (
                    <g key={ratio}>
                      <line
                        x1={padLeft}
                        y1={yPos}
                        x2={width - padRight}
                        y2={yPos}
                        stroke="#1E293B"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padLeft - 8}
                        y={yPos + 4}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Area & Lines */}
                <path d={visitAreaPath} fill="url(#visitAreaGrad)" />
                <path d={visitLinePath} fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
                <path
                  d={saveLinePath}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />

                {/* Vertical Guide on Focus */}
                <line
                  x1={focusedPoint.x}
                  y1={padTop}
                  x2={focusedPoint.x}
                  y2={padTop + innerH}
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />

                {/* Interactive Hit Columns & Nodes */}
                {coords.map((pt, idx) => {
                  const isFocused = focusedPoint.date === pt.date;
                  const colW = innerW / coords.length;
                  return (
                    <g
                      key={pt.date}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoverIdx(idx)}
                      onClick={() => setHoverIdx(idx)}
                    >
                      <rect
                        x={pt.x - colW / 2}
                        y={padTop}
                        width={colW}
                        height={innerH + 22}
                        fill="transparent"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.yVisit}
                        r={isFocused ? 5 : 3.5}
                        fill={isFocused ? '#FFFFFF' : '#3B82F6'}
                        stroke="#1447E6"
                        strokeWidth="2"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.ySave}
                        r={isFocused ? 4.5 : 3}
                        fill={isFocused ? '#FFFFFF' : '#38BDF8'}
                        stroke="#0284C7"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pt.x}
                        y={height - 10}
                        textAnchor="middle"
                        fill={isFocused ? '#E2E8F0' : '#94A3B8'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pt.date}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right 5 Cols: Source Breakdown + Anonymous Visitor Footprint */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Access Sources */}
            <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-white">访问来源分布</h3>
                <span className="text-xs text-slate-400">{dataset.label}</span>
              </div>

              <div className="space-y-3.5">
                {dataset.sources.map((src) => (
                  <div key={src.label}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-200">{src.label}</span>
                      <span className="font-mono-num text-slate-300">
                        {src.count} 次 · {src.percent}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#3B82F6] transition-all duration-300"
                        style={{ width: `${src.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visitor Behavior Footprint */}
            <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-5 flex-1">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-base font-semibold text-white">访客行为足迹（示意）</h3>
                <span className="text-xs text-slate-400">页面模块交互记录</span>
              </div>

              <div className="divide-y divide-slate-800/90">
                {FOOTPRINT_EVENTS.map((ev) => (
                  <div key={ev.id} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-num font-medium text-[#93C5FD]">
                        {ev.visitorCode}
                      </span>
                      <span className="text-slate-400 font-mono-num">
                        {ev.source} · {ev.timeAgo}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-200">
                        <strong className="font-medium text-white">{ev.action}</strong>：{ev.target}
                      </span>
                      <span className="text-slate-400 font-mono-num shrink-0">{ev.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
