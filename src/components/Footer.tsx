import React, { useState } from 'react';
import { Check, Copy, QrCode } from 'lucide-react';
import { WECHAT_SERVICE_ID } from '../data/siteData';

/** 公司对外联系方式，补齐后即可在页脚展示。 */
const CONTACT_EMAIL = '';
const CONTACT_PHONE = '';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenFaqPage: () => void;
  onOpenConsult: (topic?: string) => void;
}

interface ContactForm {
  name: string;
  company: string;
  contact: string;
  email: string;
  note: string;
}

const EMPTY_FORM: ContactForm = { name: '', company: '', contact: '', email: '', note: '' };

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenFaqPage,
  onOpenConsult,
}) => {
  const [copiedInline, setCopiedInline] = useState(false);
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleInlineCopy = async () => {
    await copyText(WECHAT_SERVICE_ID);
    setCopiedInline(true);
    window.setTimeout(() => setCopiedInline(false), 2400);
  };

  const updateField = (key: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
    setSubmitted(false);
  };

  /**
   * 官网目前没有表单后端：提交时把填写内容复制到剪贴板，
   * 并打开客服微信弹窗，用户添加客服后直接粘贴发送即可。
   * 后续接入接口时，把这里替换成 POST 请求。
   */
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim()) {
      setError('请填写姓名和手机号或微信号');
      return;
    }

    const summary = [
      '【企业名片咨询】',
      `姓名：${form.name.trim()}`,
      form.company.trim() ? `公司：${form.company.trim()}` : '',
      `联系方式：${form.contact.trim()}`,
      form.email.trim() ? `邮箱：${form.email.trim()}` : '',
      form.note.trim() ? `需求：${form.note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    await copyText(summary);
    setSubmitted(true);
    onOpenConsult('提交了页脚联系表单，等待对接');
  };

  return (
    <footer className="bg-[#09142E] text-slate-300 border-t border-slate-800">
      {/* 关于我们 + 联系我们 */}
      <div
        id="about"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14 pb-12 border-b border-slate-800/90"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-xl sm:text-2xl font-bold text-white">关于我们</h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              小马名片通是面向个人与企业的微信小程序电子名片产品，提供名片制作、企业名片统一管理、名片访问数据追踪与企业私有化部署能力，帮助个人与团队把联系方式、业务内容与品牌形象装进一张可分享的数字名片。
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-400">客服微信：</span>
                <span className="font-mono-num font-semibold text-white">{WECHAT_SERVICE_ID}</span>
                <button
                  type="button"
                  onClick={handleInlineCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                >
                  {copiedInline ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>复制</span>
                    </>
                  )}
                </button>
              </div>
              {CONTACT_EMAIL ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-400">邮箱：</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-white hover:text-[#93B4FF]">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              ) : null}
              {CONTACT_PHONE ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-400">电话：</span>
                  <a
                    href={`tel:${CONTACT_PHONE}`}
                    className="font-mono-num text-white hover:text-[#93B4FF]"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-xl sm:text-2xl font-bold text-white">联系我们</h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              留下联系方式，我们会尽快与你联系；也可以直接添加客服微信沟通。
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="姓名 *"
                  aria-label="姓名"
                  className="w-full rounded-lg border border-slate-700 bg-[#0F1E42] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#60A5FA] focus:outline-none"
                />
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="公司名称"
                  aria-label="公司名称"
                  className="w-full rounded-lg border border-slate-700 bg-[#0F1E42] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#60A5FA] focus:outline-none"
                />
                <input
                  type="text"
                  value={form.contact}
                  onChange={(e) => updateField('contact', e.target.value)}
                  placeholder="手机号或微信号 *"
                  aria-label="手机号或微信号"
                  className="w-full rounded-lg border border-slate-700 bg-[#0F1E42] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#60A5FA] focus:outline-none"
                />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="邮箱"
                  aria-label="邮箱"
                  className="w-full rounded-lg border border-slate-700 bg-[#0F1E42] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#60A5FA] focus:outline-none"
                />
              </div>
              <textarea
                value={form.note}
                onChange={(e) => updateField('note', e.target.value)}
                rows={3}
                placeholder="想了解的内容，例如团队人数、私有化部署、出海需求"
                aria-label="想了解的内容"
                className="w-full rounded-lg border border-slate-700 bg-[#0F1E42] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#60A5FA] focus:outline-none"
              />

              {error ? <p className="text-xs text-rose-400">{error}</p> : null}
              {submitted ? (
                <p className="text-xs text-emerald-400">
                  联系方式已复制，请添加客服微信后直接粘贴发送，我们会尽快联系你。
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1447E6] hover:bg-[#1039B8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                >
                  提交需求
                </button>
                <span className="text-xs text-slate-500">
                  提交后会复制填写内容，添加客服微信发送即可
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Consultation Callout Strip */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-10 border-b border-slate-800/90">
        <div className="rounded-xl border border-slate-800 bg-[#0F1E42] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              需要为团队配置企业电子名片？
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              欢迎添加小马名片通客服微信，了解企业名片模板同步、5 人免费席位试用及团队扩容报价方案。
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="text-slate-400">客服微信号：</span>
              <span className="font-mono-num font-semibold text-white">{WECHAT_SERVICE_ID}</span>
              <button
                type="button"
                onClick={handleInlineCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
              >
                {copiedInline ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制微信号</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsult('通过页尾入口咨询企业名片')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1447E6] hover:bg-[#1039B8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
            >
              <QrCode className="w-4 h-4" />
              <span>查看客服微信二维码</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiet Footer Links & Copyright */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
            <span className="text-sm font-semibold text-white">小马名片通</span>
          </span>
          <span>微信小程序电子名片 · 面向个人与企业团队</span>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="页脚导航">
          {[
            { href: '/#card-showcase', label: '电子名片' },
            { href: '/#workflow', label: '名片制作' },
            { href: '/#team-management', label: '企业名片' },
            { href: '/#analytics', label: '数据追踪' },
            { href: '/#pricing', label: '价格方案' },
            { href: '/#about', label: '关于我们' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                onNavigateSection(item.href.replace('/#', ''));
              }}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a href="/news" className="hover:text-white transition-colors">
            新闻动态
          </a>
          <a
            href="/faq"
            onClick={(event) => {
              event.preventDefault();
              onOpenFaqPage();
            }}
            className="hover:text-white transition-colors"
          >
            常见问题
          </a>
        </nav>
      </div>
    </footer>
  );
};
