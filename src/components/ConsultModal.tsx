import React, { useEffect, useState } from 'react';
const wechatQr = '/images/wechat-qr.png';
import { Check, Copy, X } from 'lucide-react';
import { WECHAT_SERVICE_ID } from '../data/siteData';

interface ConsultModalProps {
  open: boolean;
  onClose: () => void;
  contextTopic?: string;
}

export const ConsultModal: React.FC<ConsultModalProps> = ({ open, onClose, contextTopic }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_SERVICE_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WECHAT_SERVICE_ID;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 sm:p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 id="consult-modal-title" className="text-lg font-semibold text-slate-900">
              添加客服微信咨询
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {contextTopic || '了解企业名片配置、席位扩容规则或功能演示'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#1447E6]"
            aria-label="关闭弹窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-6 flex flex-col items-center">
<img src={wechatQr} alt="客服微信二维码" width={180} height={180} className="rounded-lg border border-slate-200" /><p className="mt-2.5 text-xs text-slate-400">微信扫一扫，添加客服</p>

          <div className="mt-5 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500">企业客服微信号</div>
              <div className="mt-0.5 text-base font-semibold text-slate-900 font-mono-num tracking-wide">
                {WECHAT_SERVICE_ID}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1447E6] ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1447E6] hover:bg-[#1039B8] text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>已复制微信号</span>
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

        <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span>微信扫一扫或搜索微信号即可添加</span>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 font-medium py-1 px-2 rounded"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};
