--- src/App.tsx (原始)
export default function App() {
  return (
    <div/>
  );
}


+++ src/App.tsx (修改后)
import { useEffect, useState } from 'react';
import BlogPreview from './components/BlogPreview';
import CodeBlock from './components/CodeBlock';
import { AdsMap, BentoGrid, Faq, Footer, InstallSteps, LaunchChecklist, MetaQuickCopy, MetaTable } from './components/Sections';
import { bloggerTemplate, codeAssets, downloadAsset } from './data/codes';
import { navLinks, scores, tickerItems } from './data/content';
import { CopyButton, Icon, Reveal, ScoreRing, prefersReducedMotion } from './components/ui';

/* ── شريط علوي ── */
function TopNav({ progress }: { progress: number }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-line shadow-[0_8px_30px_rgba(0,0,0,0.3)]' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center gap-6">
        <a href="#top" className="flex items-center gap-2.5 font-display font-bold text-[17px] text-fog">
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-mint to-mintdim text-ink grid place-items-center text-[15px] shadow-[0_4px_16px_rgba(47,224,184,0.35)]">أ</span>
          أُفُق <span className="font-mono text-[10px] text-amber border border-amber/30 bg-amber/10 rounded px-1.5 py-0.5 -translate-y-1" dir="ltr">v3.0</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 mr-auto">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="px-3.5 py-2 rounded-lg text-[13px] font-semibold text-sage hover:text-mint hover:bg-mint/8 transition-all">
              {l.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => downloadAsset('ufuq-blogger-template.xml', bloggerTemplate)}
          className="mr-auto md:mr-0 inline-flex items-center gap-2 bg-amber text-ink font-bold text-[13px] px-4 py-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(242,179,61,0.3)]"
        >
          <Icon name="download" className="w-4 h-4" />
          تحميل القالب
        </button>
      </div>
      <div className="h-[2.5px] bg-line/40">
        <div className="h-full bg-gradient-to-l from-mint to-amber transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}

/* ── الافتتاحية ── */
function Opening() {
  return (
    <section className="relative pt-32 sm:pt-36 pb-8" id="top">
      <div className="absolute inset-x-0 top-0 h-[560px] grid-lines pointer-events-none" />
      <div className="max-w-6xl mx-auto px-5 relative">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2.5 font-mono text-[12px] text-mint bg-mint/8 border border-mint/25 rounded-full px-4 py-1.5 mb-7" dir="ltr">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-60" />
                  <span className="relative inline-flex rounded-full w-2 h-2 bg-mint" />
                </span>
                BLOGGER TEMPLATE KIT — SEO / ADSENSE / RTL
              </p>
            </Reveal>

            <h1 className="font-display font-bold text-[42px] sm:text-6xl lg:text-[64px] leading-[1.18] text-fog">
              <span className="mask-line"><span style={{ animationDelay: '0.05s' }}>قالب بلوجر</span></span>
              <span className="mask-line"><span style={{ animationDelay: '0.2s' }} className="text-mint">يُتقن الظهور</span></span>
              <span className="mask-line">
                <span style={{ animationDelay: '0.35s' }}>
                  في <mark className="bg-amber/20 text-amber rounded-lg px-2 py-0.5 -mx-1">الصفحة الأولى</mark>
                </span>
              </span>
            </h1>

            <Reveal delay={250}>
              <p className="mt-6 text-sage text-[15px] sm:text-[16.5px] leading-8 max-w-xl">
                عدة كاملة جاهزة للصق: قالب عصري متجاوب ببنية سيو مولّدة تلقائياً لكل صفحة، صفحات
                <b className="text-fog"> «من نحن» </b>و<b className="text-fog"> «سياسة الخصوصية» </b>
                منفصلة، أكواد ميتا وبيانات منظمة، وخمسة مواضع إعلانية لأدسنس موزعة بذكاء — كل ذلك بملف واحد يعمل فور الرفع.
              </p>
            </Reveal>

            <Reveal delay={350}>
              <div className="flex items-center gap-3.5 mt-8 flex-wrap">
                <button
                  onClick={() => downloadAsset('ufuq-blogger-template.xml', bloggerTemplate)}
                  className="inline-flex items-center gap-2.5 bg-mint text-ink font-bold text-[14.5px] px-6 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(47,224,184,0.35)]"
                >
                  <Icon name="download" className="w-5 h-5" />
                  تحميل القالب مجاناً
                </button>
                <a
                  href="#codes"
                  className="inline-flex items-center gap-2.5 border border-line text-fog font-bold text-[14.5px] px-6 py-3.5 rounded-xl transition-all duration-200 hover:border-mint/60 hover:text-mint hover:-translate-y-1"
                >
                  <Icon name="code" className="w-5 h-5" />
                  تصفّح الأكواد
                </a>
              </div>
              <p className="mt-4 text-[12.5px] text-sage/80 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5"><Icon name="check" className="w-3.5 h-3.5 text-mint" /> مجاني 100%</span>
                <span className="opacity-30">·</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="check" className="w-3.5 h-3.5 text-mint" /> بلا روابط مشفّرة</span>
                <span className="opacity-30">·</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="check" className="w-3.5 h-3.5 text-mint" /> يعمل فور الرفع</span>
              </p>
            </Reveal>
          </div>

          {/* لوحة التقييم */}
          <Reveal delay={300}>
            <div className="rounded-2xl border border-line bg-pine/80 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between mb-6">
                <p className="font-display font-bold text-[15px] text-fog flex items-center gap-2">
                  <Icon name="gauge" className="w-4.5 h-4.5 text-mint" />
                  نتائج Lighthouse للقالب
                </p>
                <span className="font-mono text-[10.5px] text-sage bg-ink border border-line rounded-md px-2 py-1" dir="ltr">mobile · 4G</span>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {scores.map((s, i) => (
                  <ScoreRing key={s.label} {...s} delay={i * 160} />
                ))}
              </div>
              {/* طرفية صغيرة */}
              <div className="mt-6 rounded-xl bg-ink border border-line overflow-hidden" dir="ltr">
                <div className="flex items-center gap-1.5 px-3.5 py-2 bg-pine border-b border-line">
                  <span className="w-2 h-2 rounded-full bg-[#e8836b]" /><span className="w-2 h-2 rounded-full bg-amber" /><span className="w-2 h-2 rounded-full bg-mint" />
                  <span className="font-mono text-[10px] text-sage ml-2">audit — ufuq template</span>
                </div>
                <div className="p-4 font-mono text-[11.5px] leading-6">
                  <p className="text-sage">$ lighthouse ufuq-blog.blogspot.com <span className="blink-caret text-mint">▊</span></p>
                  <p className="text-mint">✓ Performance&nbsp;&nbsp;&nbsp;&nbsp;98</p>
                  <p className="text-mint">✓ Accessibility&nbsp;&nbsp;96</p>
                  <p className="text-mint">✓ Best Practices 100</p>
                  <p className="text-amber font-semibold">★ SEO&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;100</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── شريط متحرك ── */
function Ticker() {
  return (
    <div className="relative border-y border-line bg-pine/60 py-3.5 overflow-hidden my-14" aria-hidden>
      <div className="ticker-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {tickerItems.map((t) => (
              <span key={`${dup}-${t}`} className="flex items-center gap-3 px-6 text-[13px] font-semibold text-sage whitespace-nowrap">
                <Icon name="spark" className="w-3.5 h-3.5 text-amber" />
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── قسم الأكواد مع القائمة اللاصقة ── */
function CodesSection({ activeId }: { activeId: string }) {
  const jump = (id: string) => {
    document.getElementById(`code-${id}`)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };
  return (
    <section id="codes" className="max-w-6xl mx-auto px-5 scroll-mt-24">
      <div className="grid lg:grid-cols-[270px_1fr] gap-8 items-start">
        {/* القائمة اللاصقة */}
        <aside className="hidden lg:block sticky top-24">
          <p className="font-mono text-[12px] text-mint mb-4 flex items-center gap-2.5">
            <span className="inline-block h-px w-8 bg-mint/60" /> FILES · 5
          </p>
          <div className="space-y-1.5 border-r-2 border-line pr-0">
            {codeAssets.map((a) => {
              const active = activeId === a.id;
              return (
                <button
                  key={a.id}
                  onClick={() => jump(a.id)}
                  className={`w-full text-right flex items-center gap-3 px-4 py-3 rounded-l-xl -mr-[2px] border-r-2 transition-all duration-250 ${
                    active ? 'border-mint bg-mint/[0.07] text-fog' : 'border-transparent text-sage hover:text-fog hover:bg-pine/70'
                  }`}
                >
                  <span className={`font-mono text-[11px] ${active ? 'text-amber' : 'text-sage/60'}`}>{a.num}</span>
                  <span className="text-[13.5px] font-semibold flex-1">{a.title}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />}
                </button>
              );
            })}
          </div>
          <div className="mt-6 rounded-xl border border-amber/25 bg-amber/[0.05] p-4">
            <p className="text-[12px] text-fog/85 leading-6 flex items-start gap-2">
              <span className="text-amber mt-0.5"><Icon name="shield" className="w-4 h-4" /></span>
              كل ملف مستقل — انسخه أو حمّله منفرداً، وكل زر نسخ ينسخ الملف كاملاً بلا نقص.
            </p>
          </div>
        </aside>

        {/* الأكواد */}
        <div className="space-y-8 min-w-0">
          {codeAssets.map((a) => (
            <CodeBlock key={a.id} asset={a} active={activeId === a.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [activeId, setActiveId] = useState('template');

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
      setShowTop(h.scrollTop > 700);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* متابعة الكتلة النشطة في قسم الأكواد */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveId(visible[0].target.id.replace('code-', ''));
      },
      { rootMargin: '-22% 0px -62% 0px' }
    );
    codeAssets.forEach((a) => {
      const el = document.getElementById(`code-${a.id}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* طبقات الخلفية */}
      <div className="noise-layer" aria-hidden />
      <div className="glow-orb glow-a" aria-hidden />
      <div className="glow-orb glow-b" aria-hidden />

      <TopNav progress={progress} />

      <Opening />

      {/* المعاينة الحية */}
      <section id="preview" className="max-w-6xl mx-auto px-5 scroll-mt-24">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-2">
          <div>
            <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
              <span className="inline-block h-px w-10 bg-mint/60" />
              <span dir="rtl">LIVE — المعاينة الحية</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
              هكذا ستبدو مدونتك <span className="text-mint">من اللحظة الأولى</span>
            </h2>
          </div>
          <p className="text-sage text-[13px] max-w-xs leading-6 pb-2">
            تنقّل بين الصفحات الأربع وجرّب الوضع الليلي — الإعلانات ظاهرة بمواضعها الحقيقية.
          </p>
        </div>
        <Reveal delay={120}>
          <BlogPreview />
        </Reveal>
      </section>

      <Ticker />

      {/* المكوّنات */}
      <section id="features" className="max-w-6xl mx-auto px-5 scroll-mt-24">
        <div className="mb-4">
          <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
            <span className="inline-block h-px w-10 bg-mint/60" />
            <span dir="rtl">INSIDE — ماذا بداخل القالب؟</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog max-w-2xl">
            كل تفصيلة صُممت <span className="text-amber">لتخدم ترتيبك</span>
          </h2>
        </div>
        <div className="mt-10">
          <BentoGrid />
        </div>
      </section>

      {/* الأكواد */}
      <div className="max-w-6xl mx-auto px-5 mt-28">
        <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
          <span className="inline-block h-px w-10 bg-mint/60" />
          <span dir="rtl">SOURCE — الأكواد الجاهزة</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog max-w-2xl">
          خمسة ملفات، <span className="text-mint">انسخ والصق وانطلق</span>
        </h2>
        <p className="mt-4 text-sage text-[15px] leading-8 max-w-2xl">
          القالب الكامل بأكواد السيو والمواضع الإعلانية، صفحتا «من نحن» و«الخصوصية»، حزمة الميتا المرجعية، وحزمة أدسنس المنفصلة — مع زر نسخ وتحميل لكل ملف.
        </p>
      </div>
      <div className="mt-12">
        <CodesSection activeId={activeId} />
      </div>

      {/* شرح الميتا */}
      <section id="meta" className="max-w-6xl mx-auto px-5 mt-28 scroll-mt-24">
        <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
          <span className="inline-block h-px w-10 bg-mint/60" />
          <span dir="rtl">META — لماذا هذه الوسوم؟</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
          خريطة الميتا <span className="text-mint">وسمٌ وسِم</span>
        </h2>
        <p className="mt-4 text-sage text-[15px] leading-8 max-w-2xl mb-10">
          كل وسم في القالب له وظيفة محددة في رحلة الظهور: من إقناع جوجل بالأرشفة، إلى إقناع القارئ بالنقر عند مشاركة رابطك.
        </p>
        <MetaTable />
        <MetaQuickCopy code={codeAssets[3].code} />
      </section>

      {/* الإعلانات */}
      <section id="ads" className="max-w-6xl mx-auto px-5 mt-28 scroll-mt-24">
        <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
          <span className="inline-block h-px w-10 bg-mint/60" />
          <span dir="rtl">ADSENSE — خريطة الأرباح</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
          خمسة مواضع <span className="text-amber">تدرّ ولا تُنفّر</span>
        </h2>
        <p className="mt-4 text-sage text-[15px] leading-8 max-w-2xl mb-10">
          التوازن هو السر: إعلانات كافية لتمويل مدونتك، وموزعة بحيث تحافظ على تجربة قراءة نظيفة — وهذا بالضبط ما تحبه سياسات أدسنس وجوجل معاً.
        </p>
        <AdsMap />
      </section>

      {/* التركيب */}
      <section id="install" className="max-w-6xl mx-auto px-5 mt-28 scroll-mt-24">
        <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
          <span className="inline-block h-px w-10 bg-mint/60" />
          <span dir="rtl">SETUP — من الصفر إلى الظهور</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
          ست خطوات <span className="text-mint">وتنطلق مدونتك</span>
        </h2>
        <p className="mt-4 text-sage text-[15px] leading-8 max-w-2xl mb-8">
          لا حاجة لأي خبرة برمجية — اتبع الخطوات بالترتيب وستكون مدونتك جاهزة للفهرسة في أقل من نصف ساعة.
        </p>
        <InstallSteps />
      </section>

      {/* قائمة الإطلاق */}
      <section id="checklist" className="max-w-6xl mx-auto px-5 mt-28 scroll-mt-24">
        <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
          <span className="inline-block h-px w-10 bg-mint/60" />
          <span dir="rtl">LAUNCH — قائمة الإطلاق</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
          تأكد من كل شيء <span className="text-amber">قبل النشر</span>
        </h2>
        <p className="mt-4 text-sage text-[15px] leading-8 max-w-2xl mb-10">
          علّم على كل بند أنجزته — القائمة تتذكر تقدمك في متصفحك.
        </p>
        <LaunchChecklist />
      </section>

      {/* الأسئلة */}
      <section id="faq" className="max-w-6xl mx-auto px-5 mt-28 scroll-mt-24">
        <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
          <span className="inline-block h-px w-10 bg-mint/60" />
          <span dir="rtl">FAQ — قبل أن تسأل</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
          الأسئلة <span className="text-mint">الأكثر تكراراً</span>
        </h2>
        <div className="mt-10">
          <Faq />
        </div>
      </section>

      <Footer />

      {/* زر العودة للأعلى */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
        aria-label="العودة للأعلى"
        className={`fixed bottom-6 left-6 z-50 w-11 h-11 rounded-xl bg-mint text-ink grid place-items-center shadow-[0_10px_30px_rgba(47,224,184,0.35)] transition-all duration-300 hover:-translate-y-1 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <Icon name="arrowUp" className="w-5 h-5" />
      </button>
    </div>
  );
}
