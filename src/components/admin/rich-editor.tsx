'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface RichEditorProps {
  value: string;
  onChange: (html: string) => void;
  /** 粘贴富文本后回传提取到的标题、摘要与首图，供表单自动填充。 */
  onExtract?: (info: { title?: string; summary?: string; cover?: string }) => void;
}

/** 从粘贴的 HTML 中提取标题、摘要与首图。 */
function extractFromHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const clean = (value: string | null | undefined) => (value ?? '').replace(/\s+/g, ' ').trim();

  const heading = doc.querySelector('h1, h2');
  const firstParagraph = doc.querySelector('p');
  const firstImage = doc.querySelector('img');

  const title = clean(heading?.textContent) || clean(firstParagraph?.textContent).slice(0, 40);
  const summary = clean(firstParagraph?.textContent).slice(0, 120);
  const cover = firstImage?.getAttribute('src') ?? '';
  const safeCover = /^https?:\/\//.test(cover) ? cover : '';

  return { title, summary, cover: safeCover };
}

/**
 * 富文本编辑器：直接粘贴 135 编辑器或整段 HTML，保留源排版。
 * 内容以 HTML 字符串回传，交给服务端清洗后入库。
 */
export function RichEditor({ value, onChange, onExtract }: RichEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [sourceMode, setSourceMode] = useState(false);
  const [uploading, setUploading] = useState(false);

  // 外部值变化（例如切换文章）时同步到编辑器，避免打断正在输入的光标
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || sourceMode) return;
    if (document.activeElement === editor) return;
    if (editor.innerHTML !== value) editor.innerHTML = value;
  }, [value, sourceMode]);

  const emit = useCallback(() => {
    const editor = editorRef.current;
    if (editor) onChange(editor.innerHTML);
  }, [onChange]);

  const handlePaste = useCallback(() => {
    // 浏览器完成粘贴插入后再读取，才能拿到完整的 HTML
    window.setTimeout(() => {
      const editor = editorRef.current;
      if (!editor) return;
      onChange(editor.innerHTML);
      if (onExtract) onExtract(extractFromHtml(editor.innerHTML));
    }, 0);
  }, [onChange, onExtract]);

  const runCommand = (command: string, argument?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, argument);
    emit();
  };

  const uploadImage = async (file: File) => {
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const response = await fetch('/api/cms/media', { method: 'POST', body: form });
      const data = (await response.json()) as { item?: { id: string } };
      if (data.item) {
        const url = `/api/cms/media/${data.item.id}`;
        editorRef.current?.focus();
        document.execCommand('insertHTML', false, `<p><img src="${url}" alt="" style="max-width:100%" /></p>`);
        emit();
      }
    } finally {
      setUploading(false);
    }
  };

  const toolbar = [
    { label: '正文', command: 'formatBlock', value: 'p' },
    { label: 'H2', command: 'formatBlock', value: 'h2' },
    { label: 'H3', command: 'formatBlock', value: 'h3' },
    { label: 'B', command: 'bold' },
    { label: 'I', command: 'italic' },
    { label: '列表', command: 'insertUnorderedList' },
    { label: '引用', command: 'formatBlock', value: 'blockquote' },
    { label: '清除格式', command: 'removeFormat' },
  ];

  return (
    <div className="rounded-xl border border-slate-300 bg-white">
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-2 py-1.5">
        {toolbar.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => runCommand(item.command, item.value)}
            className="rounded px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            {item.label}
          </button>
        ))}

        <label className="cursor-pointer rounded px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 hover:text-slate-900">
          {uploading ? '上传中…' : '插入图片'}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void uploadImage(file);
              event.target.value = '';
            }}
          />
        </label>

        <button
          type="button"
          onClick={() => setSourceMode((prev) => !prev)}
          className={`ml-auto rounded px-2 py-1 text-xs ${
            sourceMode ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {sourceMode ? '可视化' : 'HTML 源码'}
        </button>
      </div>

      {sourceMode ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={20}
          spellCheck={false}
          className="w-full resize-y bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 focus:outline-none"
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emit}
          onBlur={emit}
          onPaste={handlePaste}
          className="article-body min-h-[420px] max-h-[70vh] overflow-y-auto p-4 focus:outline-none"
          data-placeholder="把 135 编辑器或其他编辑器里的整段内容直接粘贴到这里，排版会保留"
        />
      )}

      <p className="border-t border-slate-100 px-3 py-2 text-[11px] text-slate-400">
        支持直接从 135 编辑器、网页或 HTML 文件粘贴；粘贴后会自动提取标题、摘要与首图。
      </p>
    </div>
  );
}
