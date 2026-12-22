import React, { useEffect, useState } from 'react';
import { Check, Layers, RotateCcw, UserMinus, UserPlus } from 'lucide-react';

type TeamScenario = 'onboard' | 'offboard' | 'template';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  status: '在职启用' | '新录入' | '待移出';
}

const SCENARIO_TABS: {
  id: TeamScenario;
  title: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  actionLabel: string;
}[] = [
  {
    id: 'template',
    title: '管理模板',
    summary: '统一更新企业简介、品牌封面与产品模块，一键同步至全体员工名片。',
    icon: Layers,
    actionLabel: '演示同步全员模板',
  },
  {
    id: 'onboard',
    title: '录入员工',
    summary: '管理员录入资料或邀请员工加入企业团队，快速生成带企业抬头的统一名片。',
    icon: UserPlus,
    actionLabel: '演示录入新成员',
  },
  {
    id: 'offboard',
    title: '员工离职',
    summary: '移出离职成员后立即停用其企业名片身份，并释放对应的企业席位供新成员使用。',
    icon: UserMinus,
    actionLabel: '演示移出离职成员',
  },
];

const INITIAL_ROSTER: TeamMember[] = [
  { id: 'm1', name: '林致远', role: '方案总监', department: '企业业务部', status: '在职启用' },
  { id: 'm2', name: '苏文静', role: '大客户经理', department: '华东销售部', status: '在职启用' },
  { id: 'm3', name: '周宇航', role: '区域专员', department: '渠道拓展部', status: '待移出' },
];

export const TeamManagementSection: React.FC = () => {
  const [scenario, setScenario] = useState<TeamScenario>('template');
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [runCounter, setRunCounter] = useState(0);

  // Trigger staged demonstration automatically on scenario switch or replay button
  useEffect(() => {
    setPhase('idle');
    const t1 = window.setTimeout(() => setPhase('running'), 350);
    const t2 = window.setTimeout(() => setPhase('done'), 1350);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [scenario, runCounter]);

  const replayAnimation = () => {
    setRunCounter((c) => c + 1);
  };

  // Compute simulated state based on scenario + phase
  const totalSeats = 20;
  let usedSeats = 12;
  if (scenario === 'onboard') {
    usedSeats = phase === 'done' ? 13 : 12;
  } else if (scenario === 'offboard') {
    usedSeats = phase === 'done' ? 11 : 12;
  }

  return (
    <section id="team-management" className="py-16 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-5 lg:mb-6">
          <div className="text-sm font-medium text-[#1447E6] mb-2">企业名片</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            <span className="block">什么是企业名片？</span>
            <span className="block">企业名片主页统一配置，员工可自定义个人名片</span>
          </h2>
        </div>

        <p className="max-w-[760px] text-base text-slate-600 leading-[1.75] mb-8 lg:mb-10">
          企业名片由企业统一认证和配置：企业简介、产品服务与品牌视觉由管理员在后台统一维护。企业主页全员一致，员工只维护自己的姓名、职位、联系方式与个性内容。新人入职即生成带企业身份的名片，离职后身份停用、席位回收。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 lg:mb-12">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-sm font-semibold text-slate-900">品牌统一</div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              企业简介、封面与产品模块后台维护一次，全员名片同步更新
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-sm font-semibold text-slate-900">管理省心</div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              成员集中录入，离职即时停用企业身份并回收席位，席位可复用给新人
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-sm font-semibold text-slate-900">对外可信</div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              名片自带企业认证身份，客户一眼确认你所在的公司与职务
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 3 Scenario Switchers */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              {SCENARIO_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === scenario;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScenario(tab.id)}
                    className={`w-full text-left rounded-xl border p-4 sm:p-5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                      isActive
                        ? 'border-[#1447E6] bg-[#EFF4FF]/65 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isActive ? 'bg-[#1447E6] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-base font-semibold text-slate-900">{tab.title}</span>
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          isActive ? 'text-[#1447E6]' : 'text-slate-400'
                        }`}
                      >
                        {isActive ? '正在演示' : '点击切换'}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{tab.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
              <span>点击左侧场景可随时切换并查看对应操作过程</span>
              <button
                type="button"
                onClick={replayAnimation}
                className="inline-flex items-center gap-1.5 text-[#1447E6] hover:text-[#1039B8] font-medium py-1.5 px-2.5 rounded-md hover:bg-[#EFF4FF] transition-colors shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重播操作演示</span>
              </button>
            </div>
          </div>

          {/* Right: Animated Enterprise Admin Workspace Simulation */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-6 flex flex-col justify-between">
              {/* Top Bar of Simulated Admin Console */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    企业名片管理后台（操作演示）
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {scenario === 'onboard' && '场景 01：录入新员工资料并自动分配企业席位'}
                    {scenario === 'offboard' && '场景 02：移出离职员工并即时释放可用席位'}
                    {scenario === 'template' && '场景 03：统一修改企业简介并同步至团队成员名片'}
                  </div>
                </div>

                {/* Seat Counter Pill-free Stat Block */}
                <div className="rounded-lg bg-white border border-slate-200 px-3.5 py-2 flex items-center gap-4">
                  <div>
                    <div className="text-[11px] text-slate-500">已使用席位（示意）</div>
                    <div className="text-sm font-semibold text-slate-900 font-mono-num">
                      <span
                        className={
                          phase === 'done' && scenario !== 'template'
                            ? 'text-[#1447E6] transition-colors'
                            : ''
                        }
                      >
                        {usedSeats}
                      </span>{' '}
                      / {totalSeats} 人
                    </div>
                  </div>
                  <div className="h-6 w-[1px] bg-slate-200" aria-hidden="true" />
                  <div className="text-xs font-medium text-slate-600 font-mono-num">
                    剩余 {totalSeats - usedSeats} 席
                  </div>
                </div>
              </div>

              {/* Scenario 1 & 2: Roster / Seat Animation */}
              {scenario !== 'template' ? (
                <div className="py-5 space-y-4 flex-1 flex flex-col justify-between">
                  {/* Action Strip */}
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {scenario === 'onboard' ? (
                      <>
                        <div className="text-xs sm:text-sm text-slate-700">
                          <span className="font-medium text-slate-900">待录入成员：</span>
                          <span>陈思远 · 华东区业务经理 · 137-****-4910</span>
                        </div>
                        <button
                          type="button"
                          onClick={replayAnimation}
                          className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all shrink-0 ${
                            phase === 'running'
                              ? 'bg-[#1039B8] text-white scale-95'
                              : phase === 'done'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#1447E6] text-white'
                          }`}
                        >
                          {phase === 'idle' && '准备录入员工'}
                          {phase === 'running' && '正在分配席位...'}
                          {phase === 'done' && '已录入并启用'}
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="text-xs sm:text-sm text-slate-700">
                          <span className="font-medium text-slate-900">操作对象：</span>
                          <span>周宇航（渠道拓展部 · 即将离职）</span>
                        </div>
                        <button
                          type="button"
                          onClick={replayAnimation}
                          className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all shrink-0 ${
                            phase === 'running'
                              ? 'bg-amber-600 text-white scale-95'
                              : phase === 'done'
                              ? 'bg-slate-800 text-white'
                              : 'bg-rose-600 text-white'
                          }`}
                        >
                          {phase === 'idle' && '移出企业团队'}
                          {phase === 'running' && '正在停用名片...'}
                          {phase === 'done' && '已移出并释放席位'}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Team Member List */}
                  <div className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 text-xs font-medium text-slate-500 grid grid-cols-12">
                      <span className="col-span-4">员工姓名</span>
                      <span className="col-span-4">部门与职位</span>
                      <span className="col-span-4 text-right">企业名片状态</span>
                    </div>

                    {INITIAL_ROSTER.map((member) => {
                      const isTargetOffboard = scenario === 'offboard' && member.id === 'm3';
                      return (
                        <div
                          key={member.id}
                          className={`px-4 py-3 grid grid-cols-12 items-center text-sm transition-all duration-300 ${
                            isTargetOffboard && phase === 'running'
                              ? 'bg-amber-50/70'
                              : isTargetOffboard && phase === 'done'
                              ? 'bg-slate-50 opacity-50'
                              : 'bg-white'
                          }`}
                        >
                          <div className="col-span-4 font-medium text-slate-900 flex items-center gap-2">
                            <span className="w-7 h-7 rounded-md bg-[#EFF4FF] text-[#1447E6] text-xs font-semibold flex items-center justify-center shrink-0">
                              {member.name[0]}
                            </span>
                            <span className={isTargetOffboard && phase === 'done' ? 'line-through text-slate-400' : ''}>
                              {member.name}
                            </span>
                          </div>
                          <div className="col-span-4 text-xs text-slate-600">
                            {member.department} · {member.role}
                          </div>
                          <div className="col-span-4 text-right text-xs font-medium">
                            {isTargetOffboard && phase === 'done' ? (
                              <span className="text-slate-500">已停用 · 席位已释放</span>
                            ) : isTargetOffboard && phase === 'running' ? (
                              <span className="text-amber-700">处理移出中...</span>
                            ) : (
                              <span className="text-emerald-700">企业名片启用中</span>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {/* Newly Onboarded Member Row */}
                    {scenario === 'onboard' && (
                      <div
                        className={`px-4 py-3 grid grid-cols-12 items-center text-sm transition-all duration-300 ${
                          phase === 'done'
                            ? 'bg-[#EFF4FF]/60 opacity-100 translate-y-0'
                            : 'bg-slate-50 opacity-40'
                        }`}
                      >
                        <div className="col-span-4 font-medium text-slate-900 flex items-center gap-2">
                          <span className="w-7 h-7 rounded-md bg-[#1447E6] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                            陈
                          </span>
                          <span>陈思远</span>
                        </div>
                        <div className="col-span-4 text-xs text-slate-600">
                          华东销售部 · 业务经理
                        </div>
                        <div className="col-span-4 text-right text-xs font-medium">
                          {phase === 'done' ? (
                            <span className="text-[#1447E6] inline-flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" />
                              新席位已激活
                            </span>
                          ) : (
                            <span className="text-slate-400">等待确认录入</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Outcome Banner */}
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 flex items-center justify-between gap-2">
                    <span>
                      {scenario === 'onboard' &&
                        (phase === 'done'
                          ? '结果示意：新成员已加入团队名录，名片自动携带企业统一简介与视觉模板（已用席位 12 → 13）。'
                          : '过程示意：管理员点击录入并提交后，系统将自动创建成员名片并扣减 1 个企业席位。')}
                      {scenario === 'offboard' &&
                        (phase === 'done'
                          ? '结果示意：离职员工企业身份已停用，所占席位已释放回团队可用席位池（已用席位 12 → 11）。'
                          : '过程示意：管理员确认移出离职成员后，名片企业信息同步停用，席位立即回收。')}
                    </span>
                  </div>
                </div>
              ) : (
                /* Scenario 3: Unified Template Management */
                <div className="py-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <div className="text-xs text-slate-500">企业统一模板编辑区</div>
                        <div className="mt-0.5 text-sm font-semibold text-slate-900">
                          {phase === 'done'
                            ? '新版企业介绍：2026 华东区智慧园区方案已上线'
                            : '当前企业介绍：专注企业数字化交付与工程实施'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={replayAnimation}
                        className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all shrink-0 ${
                          phase === 'running'
                            ? 'bg-[#1039B8] text-white scale-95'
                            : phase === 'done'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#1447E6] text-white'
                        }`}
                      >
                        {phase === 'idle' && '待同步更新'}
                        {phase === 'running' && '正在同步全员...'}
                        {phase === 'done' && '已同步至全员名片'}
                      </button>
                    </div>

                    {/* 3 Team Member Cards Updating Together */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {['林致远 · 方案总监', '苏文静 · 客户经理', '陈思远 · 业务经理'].map((person) => (
                        <div
                          key={person}
                          className={`rounded-lg border p-3 transition-all duration-300 ${
                            phase === 'done'
                              ? 'border-[#1447E6] bg-[#EFF4FF]/55'
                              : 'border-slate-200 bg-slate-50/70'
                          }`}
                        >
                          <div className="text-xs font-semibold text-slate-900 truncate">{person}</div>
                          <div className="mt-2 h-1.5 w-full rounded bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full transition-all duration-500 ${
                                phase === 'done' ? 'w-full bg-[#1447E6]' : 'w-1/2 bg-slate-400'
                              }`}
                            />
                          </div>
                          <div className="mt-2 text-[11px] text-slate-600">
                            {phase === 'done' ? '已同步新版企业简介与产品模块' : '沿用旧版企业简介模块'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
                    {phase === 'done'
                      ? '结果示意：全员名片中的企业简介、标准封面与产品模块已统一切换为最新版本，员工个人联系方式保持不变。'
                      : '过程示意：管理员只需在后台维护一次企业展示内容，即可同步覆盖团队所有成员名片。'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
