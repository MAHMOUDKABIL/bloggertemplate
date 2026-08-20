--- src/components/ui.tsx (原始)


+++ src/components/ui.tsx (修改后)
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

/* ── hook: عنصر داخل مجال الرؤية ── */
export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/* ── كشف عند التمرير ── */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ── ترويسة قسم ── */
export function SectionHeading({
  num,
  eyebrow,
  title,
  desc,
}: {
  num: string;
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="font-mono text-[13px] tracking-wide text-mint mb-3 flex items-center gap-3" dir="ltr">
        <span className="inline-block h-px w-10 bg-mint/60" />
        <span dir="rtl">{num} — {eyebrow}</span>
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.3] text-fog">
        {title}
      </h2>
      {desc && <p className="mt-4 text-sage text-[15px] sm:text-base leading-8">{desc}</p>}
    </Reveal>
  );
}

/* ── دائرة تقييم متحركة ── */
export function ScoreRing({ label, value, color, delay = 0 }: { label: string; value: number; color: string; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [display, setDisplay] = useState(0);
  const R = 30;
  const C = 2 * Math.PI * R;

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const dur = 1300;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, delay]);

  const offset = inView ? C * (1 - value / 100) : C;

  return (
    <div ref={ref} className="flex flex-col items-center gap-2.5 group">
      <div className="relative w-[84px] h-[84px] transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90 ring-anim">
          <circle cx="36" cy="36" r={R} fill="none" stroke="rgba(151,214,199,0.12)" strokeWidth="5" />
          <circle
            className="bar"
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display font-bold text-xl text-fog">
          {display}
        </span>
      </div>
      <span className="text-[12.5px] text-sage font-medium">{label}</span>
    </div>
  );
}

/* ── زر النسخ ── */
export function useCopy(timeout = 1800) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), timeout);
    },
    [timeout]
  );
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  return { copied, copy };
}

export function CopyButton({ text, label = 'نسخ الكود', small = false }: { text: string; label?: string; small?: boolean }) {
  const { copied, copy } = useCopy();
  return (
    <button
      onClick={() => copy(text)}
      className={`inline-flex items-center gap-2 rounded-lg font-semibold transition-all duration-200 border ${
        copied
          ? 'bg-mint text-ink border-mint'
          : 'bg-pine2 text-fog border-line hover:border-mint/60 hover:text-mint hover:-translate-y-0.5'
      } ${small ? 'px-3 py-1.5 text-[12px]' : 'px-4 py-2 text-[13px]'}`}
    >
      <Icon name={copied ? 'check' : 'copy'} className="w-4 h-4" />
      {copied ? 'تم النسخ ✓' : label}
    </button>
  );
}

/* ── أيقونات SVG مخصصة ── */
export function Icon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    copy: (
      <>
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V6a2 2 0 0 1 2-2h9" />
      </>
    ),
    check: <path d="M4 12.5l5 5L20 6.5" />,
    download: (
      <>
        <path d="M12 3v11m0 0l-4.5-4.5M12 14l4.5-4.5" />
        <path d="M4 17.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M15.5 15.5L21 21" />
      </>
    ),
    moon: <path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19" />
      </>
    ),
    code: <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5" />,
    target: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </>
    ),
    coin: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5v9M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.5" />
      </>
    ),
    gauge: (
      <>
        <path d="M4 17a8.5 8.5 0 1 1 16 0" />
        <path d="M12 17l4.5-6" />
        <circle cx="12" cy="17" r="1.2" fill="currentColor" />
      </>
    ),
    palette: (
      <>
        <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.8 2-1.8 0-1.5-1.5-1.7-1.5-3 0-1 .8-1.7 2-1.7h2.3c2 0 3.7-1.5 3.7-3.5 0-4-4-7-8.5-7z" />
        <circle cx="8" cy="9" r="1" fill="currentColor" />
        <circle cx="12.5" cy="7" r="1" fill="currentColor" />
        <circle cx="16.5" cy="9.5" r="1" fill="currentColor" />
        <circle cx="7.5" cy="13.5" r="1" fill="currentColor" />
      </>
    ),
    layers: (
      <>
        <path d="M12 3.5L21 8l-9 4.5L3 8l9-4.5z" />
        <path d="M3 12.5l9 4.5 9-4.5" />
        <path d="M3 17l9 4.5 9-4.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6L12 3z" />
        <path d="M8.5 12l2.3 2.3 4.7-4.8" />
      </>
    ),
    spark: <path d="M12 3l2 6.2L20.5 11 14 12.8 12 19l-2-6.2L3.5 11 10 9.2 12 3z" />,
    file: (
      <>
        <path d="M6 3.5h8L19 8.5V20a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6.5 3.5z" />
        <path d="M13.5 3.5V9H19M8.5 13.5h7M8.5 17h5" />
      </>
    ),
    arrowUp: <path d="M12 20V4m0 0l-6 6m6-6l6 6" />,
    bolt: <path d="M13 3L5 13.5h5L11 21l8-10.5h-5L13 3z" />,
    layout: (
      <>
        <rect x="3.5" y="4" width="17" height="16" rx="2" />
        <path d="M3.5 9.5h17M14.5 9.5V20" />
      </>
    ),
    external: <path d="M14 4h6v6M20 4l-9 9M19 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name] ?? paths.spark}
    </svg>
  );
}
