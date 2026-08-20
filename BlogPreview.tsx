--- src/components/BlogPreview.tsx (原始)


+++ src/components/BlogPreview.tsx (修改后)
import { useState } from 'react';
import { Icon } from './ui';

const IMG = {
  cover: 'https://image.qwenlm.ai/generated-images/572b085e-341e-450b-90c5-03a8cf5557b9/_result.png',
  speed: 'https://image.qwenlm.ai/generated-images/d7466cd0-dca2-4e0b-b3a0-fd537bc49e01/_result.png',
  ads: 'https://image.qwenlm.ai/generated-images/826d72c6-a32b-4291-bdfe-e00626513313/_result.png',
  write: 'https://image.qwenlm.ai/generated-images/83537de8-b8be-4a25-99cc-2a713ac524e7/_result.png',
};

const tabs = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'article', label: 'صفحة المقال' },
  { id: 'about', label: 'من نحن' },
  { id: 'privacy', label: 'الخصوصية' },
] as const;

type TabId = (typeof tabs)[number]['id'];

function PvAd({ label, h = 'h-14' }: { label: string; h?: string }) {
  return (
    <div
      className={`${h} rounded-lg border-2 border-dashed border-[var(--pv-brand)]/40 bg-[var(--pv-brand)]/[0.07] grid place-items-center text-[var(--pv-muted)] text-[10px] font-semibold tracking-wide`}
    >
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--pv-accent)]" />
        {label}
      </span>
    </div>
  );
}

function Chip({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full ${
        accent
          ? 'bg-[var(--pv-accent)]/20 text-[var(--pv-accent)]'
          : 'bg-[var(--pv-brand)]/10 text-[var(--pv-brand)]'
      }`}
    >
      {children}
    </span>
  );
}

function Meta({ author = 'أحمد الراشد', date = '12 يناير 2025', comments = '24' }: { author?: string; date?: string; comments?: string }) {
  return (
    <div className="flex items-center gap-2 text-[var(--pv-muted)] text-[9.5px] flex-wrap">
      <span className="flex items-center gap-1"><span className="w-4 h-4 rounded-full bg-[var(--pv-brand)]/15 text-[var(--pv-brand)] grid place-items-center text-[8px] font-bold">{author[0]}</span>{author}</span>
      <span className="opacity-40">•</span>
      <span>{date}</span>
      <span className="opacity-40">•</span>
      <span>{comments} تعليق</span>
    </div>
  );
}

function PostCard({ img, label, title, snippet, big = false }: { img: string; label: string; title: string; snippet: string; big?: boolean }) {
  return (
    <article className="group bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 cursor-pointer">
      <div className="overflow-hidden">
        <img src={img} alt={title} loading="lazy" className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-3.5 flex flex-col gap-1.5">
        <div className="flex gap-1"><Chip>{label}</Chip></div>
        <h4 className={`font-bold leading-6 text-[var(--pv-ink)] group-hover:text-[var(--pv-brand)] transition-colors ${big ? 'text-[13px]' : 'text-[12px]'}`}>{title}</h4>
        <p className="text-[var(--pv-muted)] text-[10px] leading-5 line-clamp-2">{snippet}</p>
        <div className="mt-1.5 pt-2 border-t border-[var(--pv-line)]"><Meta comments="12" /></div>
      </div>
    </article>
  );
}

export default function BlogPreview() {
  const [tab, setTab] = useState<TabId>('home');
  const [dark, setDark] = useState(false);

  return (
    <div>
      {/* شريط التبويبات */}
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <div className="flex gap-1.5 bg-pine border border-line rounded-xl p-1.5 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 sm:px-5 py-2 rounded-lg text-[12.5px] sm:text-[13px] font-semibold transition-all duration-200 ${
                tab === t.id ? 'bg-mint text-ink shadow-[0_4px_14px_rgba(47,224,184,0.3)]' : 'text-sage hover:text-fog'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setDark((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pine border border-line text-[12.5px] font-semibold text-sage hover:text-mint hover:border-mint/50 transition-all"
        >
          <Icon name={dark ? 'sun' : 'moon'} className="w-4 h-4" />
          {dark ? 'الوضع الفاتح' : 'الوضع الليلي'}
        </button>
      </div>

      {/* إطار المتصفح */}
      <div className="floaty rounded-2xl border border-line bg-[#0a2023] shadow-[0_30px_80px_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-2.5 bg-pine border-b border-line">
          <div className="flex gap-1.5" dir="ltr">
            <span className="w-3 h-3 rounded-full bg-[#e8836b]" />
            <span className="w-3 h-3 rounded-full bg-amber" />
            <span className="w-3 h-3 rounded-full bg-mint" />
          </div>
          <div className="flex-1 max-w-md mx-auto bg-ink border border-line rounded-lg px-3 py-1.5 flex items-center gap-2" dir="ltr">
            <Icon name="search" className="w-3 h-3 text-sage" />
            <span className="font-mono text-[11px] text-sage truncate">ufuq-blog.blogspot.com{tab === 'article' ? '/2025/01/seo-guide.html' : tab === 'about' ? '/p/about.html' : tab === 'privacy' ? '/p/privacy.html' : '/'}</span>
          </div>
          <span className="hidden sm:block text-[10px] font-mono text-mint border border-mint/30 bg-mint/10 px-2 py-0.5 rounded-md">معاينة حيّة</span>
        </div>

        {/* ═══ المدونة ═══ */}
        <div className={`pv ${dark ? 'dark' : ''} bg-[var(--pv-bg)] transition-colors duration-500 max-h-[560px] overflow-y-auto code-scroll`} dir="rtl" style={{ fontFamily: "'IBM Plex Sans Arabic', 'Tajawal', sans-serif" }}>
          {/* ترويسة المدونة */}
          <header className="sticky top-0 z-10 bg-[var(--pv-surface)]/95 backdrop-blur border-b border-[var(--pv-line)]">
            <div className="flex items-center gap-3 px-4 sm:px-6 h-12">
              <span className="flex items-center gap-1.5 font-bold text-[15px] text-[var(--pv-ink)]" style={{ fontFamily: "'Changa', sans-serif" }}>
                <span className="w-7 h-7 rounded-lg bg-[var(--pv-brand)] text-white grid place-items-center text-[13px] shadow-md">أ</span>
                أُفُق
              </span>
              <nav className="hidden md:flex items-center gap-1 mr-auto text-[11px] font-semibold text-[var(--pv-muted)]">
                {['الرئيسية', 'السيو', 'أدسنس', 'شروحات', 'من نحن'].map((n, i) => (
                  <span key={n} className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors hover:text-[var(--pv-brand)] hover:bg-[var(--pv-brand)]/10 ${i === 0 && tab === 'home' ? 'text-[var(--pv-brand)] bg-[var(--pv-brand)]/10' : ''}`}>{n}</span>
                ))}
              </nav>
              <span className="flex items-center gap-1.5 bg-[var(--pv-bg)] border border-[var(--pv-line)] rounded-md px-2 py-1 text-[10px] text-[var(--pv-muted)] mr-auto md:mr-0">
                <Icon name="search" className="w-3 h-3" /> بحث…
              </span>
              <span className="w-6 h-6 rounded-md border border-[var(--pv-line)] grid place-items-center text-[var(--pv-muted)] cursor-pointer">◐</span>
            </div>
          </header>

          <div className="px-4 sm:px-6 py-4">
            {/* إعلان الهيدر */}
            <PvAd label="إعلان أدسنس ① — هيدر 728×90 متجاوب" h="h-12" />

            {tab === 'home' && (
              <div className="mt-4">
                {/* بطاقة البطل */}
                <article className="group grid sm:grid-cols-2 bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                  <div className="overflow-hidden">
                    <img src={IMG.cover} alt="دليل السيو" className="w-full h-full min-h-[150px] object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col gap-2 justify-center">
                    <div className="flex gap-1.5"><Chip>السيو</Chip><Chip accent>مقال مميز</Chip></div>
                    <h3 className="font-bold text-[16px] leading-7 text-[var(--pv-ink)] group-hover:text-[var(--pv-brand)] transition-colors" style={{ fontFamily: "'Changa', sans-serif" }}>
                      الدليل الشامل لتصدّر نتائج البحث في 2025
                    </h3>
                    <p className="text-[var(--pv-muted)] text-[11px] leading-5 line-clamp-2">كل ما تحتاجه من أساسيات السيو التقني والمحتوى والروابط — بخطة عملية من 30 يوماً طبّقناها على 40 مدونة عربية.</p>
                    <Meta />
                  </div>
                </article>

                <div className="flex items-center justify-between mt-5 mb-3">
                  <h4 className="font-bold text-[14px] text-[var(--pv-ink)] relative pr-3 before:absolute before:right-0 before:top-1 before:bottom-1 before:w-1 before:rounded before:bg-[var(--pv-brand)]" style={{ fontFamily: "'Changa', sans-serif" }}>
                    أحدث المقالات
                  </h4>
                  <span className="text-[10.5px] font-bold text-[var(--pv-brand)] cursor-pointer hover:underline">عرض الكل ←</span>
                </div>

                <div className="grid lg:grid-cols-[1fr_200px] gap-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <PostCard img={IMG.speed} label="السرعة" title="كيف ترفع سرعة مدونتك إلى 95+ في PageSpeed" snippet="إعدادات بلوجر الخفية، ضغط الصور، وكود تأجيل السكربتات الذي غيّر نتائجنا." />
                    <div className="flex flex-col gap-3">
                      <div className="flex-1"><PvAd label="إعلان ② — بين المقالات In-Feed" h="h-full min-h-[90px]" /></div>
                      <PostCard img={IMG.ads} label="أدسنس" title="رفع أرباح أدسنس 3 أضعاف: تجربتنا كاملة" snippet="توزيع المواضع، أفضل المقاسات، ولماذا توقيت نشر المقال أهم مما تظن." />
                    </div>
                    <PostCard img={IMG.write} label="المحتوى" title="كتابة مقال يتصدّر: منهجية السؤال الواحد" snippet="استهدف سؤالاً واحداً، أجب عنه أفضل من الجميع، ودع الروابط الداخلية تعمل." />
                  </div>

                  {/* الشريط الجانبي */}
                  <aside className="hidden lg:flex flex-col gap-3">
                    <div className="bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-3">
                      <h5 className="font-bold text-[11px] text-[var(--pv-ink)] mb-2 relative pr-2.5 before:absolute before:right-0 before:top-0.5 before:bottom-0.5 before:w-0.5 before:bg-[var(--pv-accent)]">عن المدونة</h5>
                      <p className="text-[var(--pv-muted)] text-[9.5px] leading-4.5">نساعد صنّاع المحتوى العرب على بناء مدوّنات تتصدّر البحث وتدرّ دخلاً مستداماً.</p>
                    </div>
                    <PvAd label="إعلان ⑤ — جانبي 300×250" h="h-28" />
                    <div className="bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-3">
                      <h5 className="font-bold text-[11px] text-[var(--pv-ink)] mb-2 relative pr-2.5 before:absolute before:right-0 before:top-0.5 before:bottom-0.5 before:w-0.5 before:bg-[var(--pv-accent)]">الأكثر قراءة</h5>
                      <ol className="flex flex-col gap-2">
                        {['شرح قالب بلوجر للمبتدئين', 'أفضل 10 إضافات مجانية', 'دومين مجاني لمدونتك'].map((t, i) => (
                          <li key={t} className="flex gap-2 items-start cursor-pointer group/item">
                            <span className="text-[13px] font-bold text-[var(--pv-brand)]/50" style={{ fontFamily: "'Changa', sans-serif" }}>0{i + 1}</span>
                            <span className="text-[10px] leading-4 text-[var(--pv-ink)] group-hover/item:text-[var(--pv-brand)] transition-colors">{t}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </aside>
                </div>
              </div>
            )}

            {tab === 'article' && (
              <article className="mt-4 bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-4 sm:p-6">
                <p className="text-[10px] text-[var(--pv-muted)] mb-2">
                  <span className="text-[var(--pv-brand)] cursor-pointer hover:underline">الرئيسية</span> › <span className="text-[var(--pv-brand)] cursor-pointer hover:underline">السيو</span> › الدليل الشامل
                </p>
                <h2 className="font-bold text-[19px] sm:text-[22px] leading-9 text-[var(--pv-ink)] mb-2" style={{ fontFamily: "'Changa', sans-serif" }}>
                  الدليل الشامل لتصدّر نتائج البحث في 2025
                </h2>
                <Meta comments="24" />
                <img src={IMG.cover} alt="السيو" className="w-full rounded-lg mt-4 object-cover aspect-[21/9]" />
                <div className="mt-4"><PvAd label="إعلان أدسنس ③ — داخل المقال 336×280" h="h-24" /></div>
                <div className="mt-4 text-[12px] leading-6 text-[var(--pv-ink)] space-y-3">
                  <p>يبدأ التصدر في نتائج البحث قبل كتابة أول كلمة: بفهم نيّة الباحث. اسأل نفسك ما السؤال الذي يكتبه جمهورك فعلياً في جوجل، ثم صِغ عنوانك ليجيب عنه مباشرة — هذه وحدها ترفع نسبة النقر 40% في المتوسط.</p>
                  <blockquote className="border-r-4 border-[var(--pv-accent)] bg-[var(--pv-brand)]/[0.07] rounded-l-lg p-3 text-[11.5px] font-semibold text-[var(--pv-ink)]">
                    جوجل لا يرتّب الصفحات، بل يرتّب الإجابات. كن أفضل إجابة عن سؤال حقيقي وستأتيك المراتب الأولى.
                  </blockquote>
                  <p>بعد ذلك يأتي السيو التقني: قالب سريع، روابط قانونية Canonical، وبيانات منظمة Schema تمنح جوجل فهماً دقيقاً لمحتواك — وهذا بالضبط ما يوفره قالب أُفُق تلقائياً.</p>
                </div>
                <div className="flex gap-1.5 mt-4 flex-wrap">
                  <Chip>سيو</Chip><Chip>بلوجر</Chip><Chip>جوجل</Chip>
                </div>
                <div className="flex gap-2 mt-4 flex-wrap">
                  {['𝕏 نشر', 'f فيسبوك', '✆ واتساب', '✈ تيليجرام'].map((s) => (
                    <span key={s} className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-[var(--pv-bg)] border border-[var(--pv-line)] text-[var(--pv-muted)] cursor-pointer hover:bg-[var(--pv-brand)] hover:text-white hover:border-[var(--pv-brand)] transition-all">{s}</span>
                  ))}
                </div>
                <div className="mt-4"><PvAd label="إعلان أدسنس ④ — نهاية المقال Auto-relaxed" h="h-16" /></div>
                <div className="mt-4 flex items-center gap-3 bg-[var(--pv-bg)] border border-[var(--pv-line)] rounded-xl p-3">
                  <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[var(--pv-brand)] to-[var(--pv-accent)] text-white grid place-items-center font-bold text-[15px] shrink-0" style={{ fontFamily: "'Changa', sans-serif" }}>أ</span>
                  <div>
                    <h5 className="font-bold text-[12px] text-[var(--pv-ink)]">كتبه أحمد الراشد</h5>
                    <p className="text-[var(--pv-muted)] text-[10px] leading-4.5">كاتب محتوى متخصص في السيو التقني منذ 2018. جرّب كل ما تقرأه هنا على مدوّناته الخمس.</p>
                  </div>
                </div>
              </article>
            )}

            {tab === 'about' && (
              <div className="mt-4">
                <div className="text-center py-6 px-4 rounded-xl bg-[var(--pv-brand)]/[0.06]">
                  <span className="text-[10px] font-bold text-[var(--pv-brand)] bg-[var(--pv-brand)]/10 px-3 py-1 rounded-full">☀ تعرّف علينا</span>
                  <h2 className="font-bold text-[22px] text-[var(--pv-ink)] mt-3 mb-2" style={{ fontFamily: "'Changa', sans-serif" }}>من نحن</h2>
                  <p className="text-[var(--pv-muted)] text-[11.5px] leading-6 max-w-md mx-auto">فريق شغوف بالتقنية وصناعة المحتوى، نُبسّط المفاهيم المعقدة ونساعد صنّاع المحتوى العرب على بناء مدوّنات تتصدّر نتائج البحث.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  <div className="bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-4">
                    <span className="w-8 h-8 rounded-lg bg-[var(--pv-brand)]/10 text-[var(--pv-brand)] grid place-items-center text-[14px] mb-2">✦</span>
                    <h4 className="font-bold text-[13px] text-[var(--pv-ink)] mb-1">رسالتنا</h4>
                    <p className="text-[var(--pv-muted)] text-[10.5px] leading-5">شروحات عملية مدعومة بتجربة حقيقية، بلا حشو — فقط ما جرّبناه ونجح معنا.</p>
                  </div>
                  <div className="bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-4">
                    <span className="w-8 h-8 rounded-lg bg-[var(--pv-brand)]/10 text-[var(--pv-brand)] grid place-items-center text-[14px] mb-2">◎</span>
                    <h4 className="font-bold text-[13px] text-[var(--pv-ink)] mb-1">رؤيتنا</h4>
                    <p className="text-[var(--pv-muted)] text-[10.5px] leading-5">المرجع الأول عربياً للتدوين الاحترافي: من القالب إلى السيو إلى الربح.</p>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {[['+350', 'مقالاً'], ['+1.2M', 'قارئ شهرياً'], ['6', 'سنوات خبرة'], ['98%', 'رضا القرّاء']].map(([v, l]) => (
                    <div key={l} className="bg-[var(--pv-ink)] text-white rounded-xl py-3 text-center" style={{ background: dark ? '#0a1512' : '#10241F' }}>
                      <b className="block text-[15px]" style={{ fontFamily: "'Changa', sans-serif", color: 'var(--pv-accent)' }}>{v}</b>
                      <span className="text-[9px] opacity-75">{l}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[['أ', 'المؤسس ورئيس التحرير'], ['س', 'محررة السيو'], ['م', 'مطور القوالب']].map(([a, r]) => (
                    <div key={r} className="bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-3 text-center">
                      <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--pv-brand)] to-[var(--pv-accent)] text-white grid place-items-center font-bold mx-auto mb-1.5" style={{ fontFamily: "'Changa', sans-serif" }}>{a}</span>
                      <span className="text-[9.5px] font-bold text-[var(--pv-ink)] block">{a === 'أ' ? 'اسم الكاتب' : a === 'س' ? 'اسم الكاتبة' : 'اسم المطور'}</span>
                      <span className="text-[8.5px] text-[var(--pv-muted)]">{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'privacy' && (
              <div className="mt-4 max-w-lg mx-auto">
                <h2 className="font-bold text-[20px] text-[var(--pv-ink)] mb-1" style={{ fontFamily: "'Changa', sans-serif" }}>سياسة الخصوصية</h2>
                <p className="text-[var(--pv-muted)] text-[9.5px] mb-3">آخر تحديث: يناير 2025</p>
                <div className="border-r-4 border-[var(--pv-brand)] bg-[var(--pv-brand)]/[0.07] rounded-l-lg p-3 text-[10.5px] leading-5 text-[var(--pv-ink)] mb-4">
                  خصوصيتك مهمة بالنسبة لنا. توضح هذه الصفحة أنواع المعلومات التي نجمعها وكيف نستخدمها وخياراتك للتحكم بها.
                </div>
                <div className="space-y-2.5">
                  {[
                    ['1', 'المعلومات التي نجمعها', 'بيانات تلقائية عبر ملفات تعريف الارتباط، وأخرى تقدمها طوعاً عند التواصل.'],
                    ['2', 'إعلانات أدسنس والطرف الثالث', 'يستخدم جوجل ملف DART لعرض إعلانات مخصصة، ويمكنك تعطيلها من إعدادات إعلانات جوجل.'],
                    ['3', 'حقوقك', 'الاطلاع على بياناتك أو تصحيحها أو حذفها أو سحب موافقتك في أي وقت.'],
                  ].map(([n, t, d]) => (
                    <div key={n} className="flex gap-2.5 bg-[var(--pv-surface)] border border-[var(--pv-line)] rounded-xl p-3">
                      <span className="w-6 h-6 rounded-md bg-[var(--pv-brand)] text-white grid place-items-center text-[11px] font-bold shrink-0">{n}</span>
                      <div>
                        <h5 className="font-bold text-[11.5px] text-[var(--pv-ink)]">{t}</h5>
                        <p className="text-[var(--pv-muted)] text-[10px] leading-4.5">{d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* تذييل المدونة */}
          <footer className="border-t border-[var(--pv-line)] bg-[var(--pv-surface)] px-6 py-3 mt-2 text-center text-[9.5px] text-[var(--pv-muted)]">
            © 2025 <b className="text-[var(--pv-brand)]">مدونة أُفُق</b> — جميع الحقوق محفوظة · قالب أُفُق v3.0
          </footer>
        </div>
      </div>
    </div>
  );
}
