import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/siteData';

export const WorkflowSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeStepIndex];

  return (
    <section id="workflow" className="py-16 lg:py-22 bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-10 lg:mb-14">
          <div className="text-sm font-medium text-[#1447E6] mb-2">名片制作流程</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            电子名片如何制作生成？三分钟快速配置小马名片通主页
          </h2>
          <p className="mt-3 max-w-[720px] text-base text-slate-600 leading-relaxed">
            不需要懂排版和设计基础，普通人选样式、填资料、加内容就能做出好看简约的电子名片。三分钟完成主页配置，个人名片和企业名片都适用；做完直接转发微信，对方点开即看。不用下载 App，名片内容更新后，已经发出去的也会同步最新版本。
          </p>
        </div>

        {/* Desktop & Mobile Sequential Flow */}
        <div className="relative">
          {/* Desktop Continuous Connector Line */}
          <div
            className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-slate-200 overflow-hidden"
            aria-hidden="true"
          >
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#1447E6] to-transparent animate-flow-slide" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative z-10">
            {WORKFLOW_STEPS.map((item, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  onMouseEnter={() => setActiveStepIndex(idx)}
                  className={`group text-left rounded-xl border p-5 transition-all duration-200 bg-white focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                    isActive
                      ? 'border-[#1447E6] shadow-sm -translate-y-0.5'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-9 h-9 rounded-lg font-mono-num text-sm font-semibold flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#1447E6] text-white'
                          : 'bg-[#EFF4FF] text-[#1447E6] group-hover:bg-[#DBEAFE]'
                      }`}
                    >
                      {item.step}
                    </div>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <ArrowRight
                        className={`w-4 h-4 hidden lg:block transition-colors ${
                          isActive ? 'text-[#1447E6]' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <div className="mt-1 text-sm font-medium text-[#1447E6]">{item.summary}</div>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Step Practical Tip Strip */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono-num font-semibold text-[#1447E6]">
              步骤 {currentStep.step} · {currentStep.title}
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="text-slate-600">{currentStep.previewTip}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {WORKFLOW_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                aria-label={`查看步骤 ${s.title}`}
                onClick={() => setActiveStepIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeStepIndex ? 'w-6 bg-[#1447E6]' : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
