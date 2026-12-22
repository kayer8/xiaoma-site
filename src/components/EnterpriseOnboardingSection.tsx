import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface OnboardingStep {
  step: string;
  role: '管理员' | '员工';
  title: string;
  description: string;
  result: string;
}

const STEPS: OnboardingStep[] = [
  {
    step: '01',
    role: '管理员',
    title: '企业认证',
    description: '提交企业名称与资质完成认证，名片上展示的企业身份由此获得。',
    result: '员工名片带企业认证标识',
  },
  {
    step: '02',
    role: '管理员',
    title: '配置企业主页',
    description: '统一维护企业简介、品牌封面、产品服务与案例模块，选定企业名片模板。',
    result: '全员风格统一，改一次全员同步',
  },
  {
    step: '03',
    role: '管理员',
    title: '邀请或录入成员',
    description: '按手机号添加成员或发出邀请，系统自动校验该手机号是否已有账号。',
    result: '已有个人名片的员工直接加入，无需重复注册',
  },
  {
    step: '04',
    role: '员工',
    title: '领取并分享',
    description: '微信登录领取名片，补充姓名、职位与联系方式，转发客户或生成二维码海报。',
    result: '席位由企业统一分配，离职后自动回收',
  },
];

/**
 * 企业名片教程：从企业认证到员工领取的四步开通流程。
 * 与个人侧的「名片制作流程」区分：这里有两个角色和交接点。
 */
export const EnterpriseOnboardingSection: React.FC = () => {
  return (
    <section
      id="enterprise-onboarding"
      className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-10 lg:mb-14">
          <div className="text-sm font-medium text-[#1447E6] mb-2">企业名片教程</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            企业名片怎么制作？认证、配置、邀请、领取四步开通
          </h2>
          <p className="mt-3 max-w-[760px] text-base text-slate-600 leading-[1.75]">
            企业名片不是一张张单独做的，而是先把企业主体和主页配好，再把员工接进来。管理员完成认证并配置企业主页后，按手机号邀请成员，员工用微信登录领取即可。已有个人名片的员工直接加入，无需重新注册，全程四步，入职当天就能用上。
          </p>
        </div>

        <ol className="relative max-w-[900px] space-y-6">
          {STEPS.map((item, idx) => {
            const isOwner = item.role === '管理员';
            return (
              <li key={item.step} className="relative pl-14 sm:pl-16">
                {idx < STEPS.length - 1 && (
                  <span
                    className="absolute left-5 top-11 -bottom-6 w-px bg-slate-200"
                    aria-hidden="true"
                  />
                )}
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#1447E6] text-sm font-semibold text-white font-mono-num">
                  {item.step}
                </span>

                <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
                        isOwner
                          ? 'border-[#BFDBFE] bg-[#EFF4FF] text-[#1447E6]'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {item.role}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  </div>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>

                  <div className="mt-3 flex items-start gap-1.5 text-xs text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1447E6]" />
                    <span>{item.result}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 max-w-[900px] rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs text-slate-600 leading-relaxed">
          一个手机号只能加入一家企业 · 已有个人名片的员工直接加入，无需重复注册 · 离职移出后席位回收给新成员
        </div>
      </div>
    </section>
  );
};
