--- src/components/CodeBlock.tsx (原始)


+++ src/components/CodeBlock.tsx (修改后)
import { useMemo, useState } from 'react';
import type { CodeAsset } from '../data/codes';
import { downloadAsset } from '../data/codes';
import { CopyButton, Icon, Reveal, useCopy } from './ui';

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** تلوين خفيف للأكواد: تعليقات، وسوم، نصوص، سلاسل */
function highlight(code: string): string {
  const esc = escapeHtml(code);
  const re =
    /(&lt;!--[\s\S]*?--&gt;)|(&lt;!\[CDATA\[[\s\S]*?\]\]&gt;)|(&lt;!--=?[\s\S]*?=--&gt;)|(&lt;\/?[A-Za-z][\w.:-]*)|(&quot;[\s\S]*?&quot;)/g;
  return esc.replace(re, (m, comment, cdata, _box, tag, str) => {
    if (comment) return `<span class="tk-c">${m}</span>`;
    if (cdata) return `<span class="tk-k">${m}</span>`;
    if (tag) return `<span class="tk-t">${m}</span>`;
    if (str) return `<span class="tk-s">${m}</span>`;
    return m;
  });
}

export default function CodeBlock({ asset, active }: { asset: CodeAsset; active: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const { copied, copy } = useCopy();
  const html = useMemo(() => highlight(asset.code), [asset.code]);
  const lines = useMemo(() => asset.code.split('\n').length, [asset.code]);
  const kb = useMemo(() => (new Blob([asset.code]).size / 1024).toFixed(1), [asset.code]);

  return (
    <Reveal as="article" className={`code-frame scroll-mt-28 transition-all duration-300 ${active ? '' : ''}`}>
      <div
        id={`code-${asset.id}`}
        className={`rounded-xl overflow-hidden border transition-colors duration-300 scroll-mt-28 ${
          active ? 'border-mint/50 shadow-[0_0_40px_rgba(47,224,184,0.07)]' : 'border-line'
        } bg-[#081c1f]`}
      >
        {/* شريط العنوان */}
        <div className="flex items-center gap-3 px-4 py-3 bg-pine border-b border-line flex-wrap">
          <div className="flex gap-1.5" dir="ltr">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e8836b]" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-mint/80" />
          </div>
          <span className="font-mono text-[12.5px] text-fog/90" dir="ltr">{asset.filename}</span>
          <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-md bg-mint/10 text-mint border border-mint/20">
            {asset.lang}
          </span>
          <span className="font-mono text-[11px] text-sage mr-auto" dir="ltr">
            {lines.toLocaleString('en')} lines · {kb} KB
          </span>
        </div>

        {/* الوصف */}
        <div className="px-5 pt-4">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-display font-bold text-lg text-fog flex items-center gap-2.5">
                <span className="font-mono text-[12px] text-amber">{asset.num}</span>
                {asset.title}
              </h3>
              <p className="text-sage text-[13.5px] leading-7 mt-1.5 max-w-2xl">{asset.desc}</p>
            </div>
            <div className="flex gap-2">
              <CopyButton text={asset.code} />
              <button
                onClick={() => downloadAsset(asset.filename, asset.code)}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold bg-amber text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(242,179,61,0.25)]"
              >
                <Icon name="download" className="w-4 h-4" />
                تحميل
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {asset.chips.map((c) => (
              <span key={c} className="text-[11px] px-2.5 py-1 rounded-md bg-pine2 text-sage border border-line font-medium">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* الكود */}
        <div className="relative mt-4">
          <div
            className={`code-scroll overflow-auto bg-[#07181b] transition-[max-height] duration-500 ease-in-out ${
              expanded ? 'max-h-[4000px]' : 'max-h-[430px]'
            }`}
          >
            <pre className="p-5 whitespace-pre" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
          {!expanded && (
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#07181b] via-[#07181bcc] to-transparent pointer-events-none" />
          )}
          <div className="flex items-center justify-between border-t border-line bg-pine px-4 py-2.5">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="text-[12.5px] font-semibold text-mint hover:text-fog transition-colors inline-flex items-center gap-1.5"
            >
              <Icon name="code" className="w-3.5 h-3.5" />
              {expanded ? 'طيّ الكود' : `عرض الكود كاملاً (${lines.toLocaleString('en')} سطراً)`}
            </button>
            <button
              onClick={() => copy(asset.code)}
              className={`text-[12px] font-mono transition-colors ${copied ? 'text-mint' : 'text-sage hover:text-fog'}`}
              dir="ltr"
            >
              {copied ? '✓ copied to clipboard' : '⧉ copy all'}
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
