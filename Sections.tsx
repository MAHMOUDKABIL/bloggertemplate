--- src/components/Sections.tsx (原始)


+++ src/components/Sections.tsx (修改后)
import { useEffect, useState } from 'react';
import { adPlacements, bentoCards, checklistItems, faqItems, installSteps, metaTableRows } from '../data/content';
import { CopyButton, Icon, Reveal, SectionHeading } from './ui';

/* ═══════════ شبكة المكوّنات (Bento) ═══════════ */
export function BentoGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 auto-rows-auto">
      {bentoCards.map((c, i) => (
        <Reveal key={c.title} delay={i * 70} className={c.span}>
          <article className="group h-full rounded-xl border border-line bg-pine/70 p-6 transition-all duration-300 hover:border-mint/40 hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(0,0,0,0.35)]">
            <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-mint/10 text-mint border border-mint/20 mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Icon name={c.icon} className="w-5.5 h-5.5" />
            </span>
            <h3 className="font-display font-bold text-lg text-fog mb-2">{c.title}</h3>
            <p className="text-sage text-[13.5px] leading-7">{c.desc}</p>
            {'list' in c && c.list && (
              <ul className="mt-4 space-y-2.5">
                {c.list.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-fog/85">
                    <span className="text-mint mt-0.5 shrink-0"><Icon name="check" className="w-4 h-4" /></span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {'stats' in c && c.stats && (
              <div className="flex gap-3 mt-5">
                {c.stats.map((s) => (
                  <div key={s.k} className="flex-1 rounded-lg bg-ink border border-line px-3 py-2.5 text-center transition-colors group-hover:border-amber/40">
                    <b className="block font-mono text-amber text-[15px]" dir="ltr">{s.v}</b>
                    <span className="text-[10.5px] text-sage font-mono">{s.k}</span>
                  </div>
                ))}
              </div>
            )}
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ═══════════ جدول الميتا ═══════════ */
const impactStyle: Record<string, string> = {
  'حرج': 'bg-[#e8836b]/15 text-[#e8836b] border-[#e8836b]/30',
  'عالٍ': 'bg-amber/15 text-amber border-amber/30',
  'متوسط': 'bg-mint/12 text-mint border-mint/30',
  'بسيط': 'bg-sage/10 text-sage border-sage/25',
};

export function MetaTable() {
  return (
    <Reveal className="rounded-xl border border-line bg-pine/70 overflow-hidden">
      <div className="overflow-x-auto code-scroll">
        <table className="w-full min-w-[760px] text-right">
          <thead>
            <tr className="bg-ink/60 text-sage text-[12px] font-semibold">
              <th className="px-5 py-4 font-semibold">الوسم</th>
              <th className="px-5 py-4 font-semibold">وظيفته</th>
              <th className="px-5 py-4 font-semibold">تأثيره على السيو</th>
              <th className="px-5 py-4 font-semibold">نصيحة سريعة</th>
            </tr>
          </thead>
          <tbody>
            {metaTableRows.map((r, i) => (
              <tr key={r.tag} className={`border-t border-line/70 transition-colors hover:bg-mint/[0.04] ${i % 2 ? 'bg-ink/25' : ''}`}>
                <td className="px-5 py-4">
                  <code className="font-mono text-[12.5px] text-mint bg-mint/8 border border-mint/15 rounded-md px-2 py-1 whitespace-nowrap" dir="ltr">{r.tag}</code>
                </td>
                <td className="px-5 py-4 text-[13px] text-fog/90 leading-6">{r.role}</td>
                <td className="px-5 py-4">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${impactStyle[r.impact]}`}>{r.impact}</span>
                </td>
                <td className="px-5 py-4 text-[12.5px] text-sage leading-6">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/* ═══════════ خريطة الإعلانات التفاعلية ═══════════ */
export function AdsMap() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* مخطط الصفحة */}
      <Reveal>
        <div className="rounded-xl border border-line bg-pine/70 p-5 sm:p-7">
          <div className="rounded-lg border border-line bg-ink overflow-hidden" dir="rtl">
            {/* شريط المتصفح */}
            <div className="flex items-center gap-1.5 px-3 py-2 bg-pine border-b border-line">
              <span className="w-2 h-2 rounded-full bg-[#e8836b]" /><span className="w-2 h-2 rounded-full bg-amber" /><span className="w-2 h-2 rounded-full bg-mint" />
              <span className="font-mono text-[9px] text-sage mr-3" dir="ltr">ufuq-blog.blogspot.com</span>
            </div>
            <div className="p-4 space-y-3">
              <SlotBadge n={1} active={hovered === 1} onHover={setHovered} className="h-10" label="هيدر 728×90" />
              <div className="grid grid-cols-[1fr_88px] gap-3">
                <div className="space-y-3">
                  <div className="h-24 rounded-md bg-pine2 border border-line grid place-items-center text-[10px] text-sage">بطاقة المقال المميز</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-16 rounded-md bg-pine2 border border-line" />
                    <SlotBadge n={2} active={hovered === 2} onHover={setHovered} className="h-16" label="In-Feed" />
                    <div className="h-16 rounded-md bg-pine2 border border-line" />
                    <div className="h-16 rounded-md bg-pine2 border border-line" />
                  </div>
                  <div className="rounded-md bg-pine2 border border-line p-3 space-y-2">
                    <div className="h-2.5 w-3/4 rounded bg-line" />
                    <SlotBadge n={3} active={hovered === 3} onHover={setHovered} className="h-12" label="داخل المقال" />
                    <div className="h-2.5 w-full rounded bg-line" />
                    <div className="h-2.5 w-5/6 rounded bg-line" />
                    <SlotBadge n={4} active={hovered === 4} onHover={setHovered} className="h-10" label="نهاية المقال" />
                  </div>
                </div>
                <div className="space-y-3">
                  <SlotBadge n={5} active={hovered === 5} onHover={setHovered} className="h-24" label="جانبي 300×250" />
                  <div className="h-14 rounded-md bg-pine2 border border-line" />
                  <div className="h-14 rounded-md bg-pine2 border border-line" />
                </div>
              </div>
            </div>
          </div>
          <p className="text-[12px] text-sage mt-4 flex items-center gap-2">
            <span className="text-amber"><Icon name="spark" className="w-4 h-4" /></span>
            مرّر المؤشر فوق الأرقام المرقّمة لاستعراض تفاصيل كل موضع.
          </p>
        </div>
      </Reveal>

      {/* قائمة المواضع */}
      <div className="space-y-3">
        {adPlacements.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <div
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              className={`rounded-xl border p-4 sm:p-5 transition-all duration-300 cursor-default ${
                hovered === p.id
                  ? 'border-amber/60 bg-amber/[0.06] translate-x-[-4px]'
                  : 'border-line bg-pine/70'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={`shrink-0 w-9 h-9 rounded-lg grid place-items-center font-display font-bold text-[15px] transition-all duration-300 ${
                    hovered === p.id ? 'bg-amber text-ink scale-110' : 'bg-amber/15 text-amber'
                  }`}
                >
                  {p.id}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="font-display font-bold text-[15px] text-fog">{p.name}</h3>
                    <span className="font-mono text-[10.5px] text-mint bg-mint/8 border border-mint/20 rounded px-2 py-0.5" dir="ltr">{p.size}</span>
                  </div>
                  <p className="text-sage text-[12.5px] leading-6 mt-1">{p.why}</p>
                  <p className="text-[11px] text-sage/80 mt-1.5">
                    يظهر في: <b className="text-fog/80">{p.page}</b>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal delay={320}>
          <div className="rounded-xl border border-mint/25 bg-mint/[0.05] p-4 flex items-center justify-between gap-3 flex-wrap">
            <p className="text-[12.5px] text-fog/85 leading-6">
              <b className="text-mint">نشر سريع:</b> كود كل المواضع الخمسة جاهز في ملف واحد داخل قسم الأكواد.
            </p>
            <a href="#code-ads" className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-mint hover:text-fog transition-colors">
              الانتقال للكود <Icon name="arrowUp" className="w-3.5 h-3.5 rotate-45" />
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function SlotBadge({ n, active, onHover, className = '', label }: { n: number; active: boolean; onHover: (v: number | null) => void; className?: string; label: string }) {
  return (
    <div
      onMouseEnter={() => onHover(n)}
      onMouseLeave={() => onHover(null)}
      className={`${className} rounded-md border-2 border-dashed grid place-items-center transition-all duration-300 cursor-default ${
        active ? 'border-amber bg-amber/15 scale-[1.02]' : 'border-amber/40 bg-amber/[0.05]'
      }`}
    >
      <span className="flex items-center gap-1.5 text-[9.5px] font-bold text-amber">
        <span className={`w-4.5 h-4.5 rounded-full grid place-items-center text-[10px] ${active ? 'bg-amber text-ink' : 'bg-amber/20 text-amber'}`}>{n}</span>
        {label}
      </span>
    </div>
  );
}

/* ═══════════ خطوات التركيب ═══════════ */
export function InstallSteps() {
  return (
    <ol className="relative space-y-0 max-w-3xl">
      <span className="absolute top-4 bottom-4 right-[22px] w-px bg-gradient-to-b from-mint/60 via-line to-amber/50 hidden sm:block" aria-hidden />
      {installSteps.map((s, i) => (
        <Reveal key={s.title} as="li" delay={i * 80}>
          <div className="flex gap-5 py-5 group">
            <span className="relative z-10 shrink-0 w-11 h-11 rounded-xl bg-pine2 border border-line grid place-items-center font-display font-bold text-mint text-[16px] transition-all duration-300 group-hover:border-mint group-hover:bg-mint group-hover:text-ink group-hover:scale-110">
              {i + 1}
            </span>
            <div>
              <h3 className="font-display font-bold text-[17px] text-fog group-hover:text-mint transition-colors">{s.title}</h3>
              <p className="text-sage text-[13.5px] leading-7 mt-1.5 max-w-xl">{s.desc}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/* ═══════════ قائمة إطلاق SEO ═══════════ */
export function LaunchChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem('ufuq-checklist');
      if (saved) return JSON.parse(saved) as boolean[];
    } catch { /* ignore */ }
    return checklistItems.map(() => false);
  });

  useEffect(() => {
    try { localStorage.setItem('ufuq-checklist', JSON.stringify(checked)); } catch { /* ignore */ }
  }, [checked]);

  const done = checked.filter(Boolean).length;
  const pct = Math.round((done / checklistItems.length) * 100);
  const allDone = done === checklistItems.length;

  return (
    <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">
      <Reveal>
        <div className={`rounded-xl border p-6 text-center transition-colors duration-500 ${allDone ? 'border-mint/60 bg-mint/[0.07]' : 'border-line bg-pine/70'}`}>
          <div className="relative w-36 h-36 mx-auto">
            <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90 ring-anim">
              <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(151,214,199,0.12)" strokeWidth="6" />
              <circle
                className="bar"
                cx="36" cy="36" r="30" fill="none"
                stroke={allDone ? '#2fe0b8' : '#f2b33d'}
                strokeWidth="6" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 30}
                strokeDashoffset={2 * Math.PI * 30 * (1 - pct / 100)}
                style={{ transition: 'stroke-dashoffset .6s ease, stroke .4s ease' }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div>
                <b className="block font-display text-3xl text-fog" dir="ltr">{pct}%</b>
                <span className="text-[11px] text-sage">{done} من {checklistItems.length}</span>
              </div>
            </div>
          </div>
          <p className={`mt-4 font-display font-bold text-lg ${allDone ? 'text-mint' : 'text-fog'}`}>
            {allDone ? 'جاهز للانطلاق! 🚀' : pct >= 50 ? 'اقتربت من الجاهزية' : 'ابدأ من الأعلى'}
          </p>
          <p className="text-sage text-[12.5px] leading-6 mt-1">تُحفظ علامتك تلقائياً في متصفحك — أكمل بنداً بنداً حتى تصبح مدونتك جاهزة للأرشفة والأرباح.</p>
        </div>
      </Reveal>

      <div className="space-y-2.5">
        {checklistItems.map((item, i) => (
          <Reveal key={item} delay={i * 50}>
            <button
              onClick={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
              className={`w-full text-right rounded-xl border p-4 flex items-center gap-3.5 transition-all duration-250 group ${
                checked[i]
                  ? 'border-mint/40 bg-mint/[0.06]'
                  : 'border-line bg-pine/70 hover:border-mint/30 hover:-translate-y-0.5'
              }`}
            >
              <span
                className={`shrink-0 w-6 h-6 rounded-md border-2 grid place-items-center transition-all duration-200 ${
                  checked[i] ? 'bg-mint border-mint text-ink scale-105' : 'border-sage/40 text-transparent group-hover:border-mint/60'
                }`}
              >
                <Icon name="check" className="w-3.5 h-3.5" />
              </span>
              <span className={`text-[13.5px] leading-6 transition-colors ${checked[i] ? 'text-sage line-through decoration-mint/50' : 'text-fog/90'}`}>
                {item}
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ═══════════ الأسئلة الشائعة ═══════════ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-3xl space-y-3">
      {faqItems.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={f.q} delay={i * 50}>
            <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-mint/40 bg-pine' : 'border-line bg-pine/60 hover:border-mint/25'}`}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-right"
                aria-expanded={isOpen}
              >
                <span className={`font-display font-bold text-[15px] sm:text-[16px] transition-colors ${isOpen ? 'text-mint' : 'text-fog'}`}>{f.q}</span>
                <span className={`shrink-0 w-8 h-8 rounded-lg border grid place-items-center transition-all duration-300 ${isOpen ? 'bg-mint border-mint text-ink rotate-45' : 'border-line text-sage'}`}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
              <div className="grid transition-[grid-template-rows] duration-350 ease-out" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sage text-[13.5px] leading-8 border-t border-line/60 pt-4">{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ═══════════ شريط الأكواد المصغّر داخل قسم الميتا ═══════════ */
export function MetaQuickCopy({ code }: { code: string }) {
  return (
    <Reveal className="mt-6 rounded-xl border border-line bg-pine/70 p-5 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-3.5">
        <span className="w-10 h-10 rounded-lg bg-mint/10 border border-mint/25 text-mint grid place-items-center"><Icon name="code" /></span>
        <div>
          <p className="font-display font-bold text-[15px] text-fog">الحزمة الكاملة داخل القالب تلقائياً</p>
          <p className="text-sage text-[12.5px]">هذه الجدول للمرجع فقط — القالب يولّد كل وسم حسب الصفحة المعروضة.</p>
        </div>
      </div>
      <CopyButton text={code} label="نسخ حزمة الميتا" />
    </Reveal>
  );
}

/* ═══════════ التذييل ═══════════ */
export function Footer() {
  return (
    <footer className="relative border-t border-line bg-pine/50 mt-10">
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-display font-bold text-xl text-fog flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-lg bg-mint/10 border border-mint/25 text-mint grid place-items-center font-display">أ</span>
              قالب أُفُق <span className="font-mono text-[11px] text-amber border border-amber/30 bg-amber/10 rounded px-1.5 py-0.5" dir="ltr">v3.0</span>
            </p>
            <p className="text-sage text-[13px] leading-7 mt-3 max-w-sm">
              قالب بلوجر عربي مفتوح — صُنع بحُب لصنّاع المحتوى الذين يريدون الظهور في الصفحة الأولى.
            </p>
          </div>
          <div className="flex gap-14">
            <div>
              <p className="text-[12px] font-bold text-fog mb-3">الأقسام</p>
              <ul className="space-y-2 text-[12.5px] text-sage">
                <li><a className="link-underline hover:text-mint transition-colors" href="#preview">المعاينة الحية</a></li>
                <li><a className="link-underline hover:text-mint transition-colors" href="#codes">الأكواد الجاهزة</a></li>
                <li><a className="link-underline hover:text-mint transition-colors" href="#ads">خريطة الإعلانات</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-bold text-fog mb-3">ابدأ الآن</p>
              <ul className="space-y-2 text-[12.5px] text-sage">
                <li><a className="link-underline hover:text-mint transition-colors" href="#install">خطوات التركيب</a></li>
                <li><a className="link-underline hover:text-mint transition-colors" href="#checklist">قائمة الإطلاق</a></li>
                <li><a className="link-underline hover:text-mint transition-colors" href="#faq">الأسئلة الشائعة</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-line/70 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-sage">
          <p>© 2025 قالب أُفُق — جميع الأكواد مجانية للاستخدام الشخصي والتجاري.</p>
          <p className="font-mono text-[11px]" dir="ltr">Blogger Layouts v3 · SEO-ready · AdSense-safe</p>
        </div>
      </div>
    </footer>
  );
}
