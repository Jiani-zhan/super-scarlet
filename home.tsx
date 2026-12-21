import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { useLang } from "./i18n";
import { MenuAutomationCaseStudy } from "./MenuAutomationCaseStudy";
import { DiningStudy } from "./AnalyticsStudies";
import { NetflixCatalogProject } from "./NetflixCatalogProject";
import { CommenceCoverIllustration, ConcertQueenCoverIllustration } from "./ProjectCoverIllustrations";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// One observer per card; whichever has the largest intersectionRatio wins.
// Ratios are stored in a ref so all callbacks share the same mutable array
// without triggering extra renders — only the winning index triggers setState.
const RATIO_THRESHOLDS = Array.from({ length: 101 }, (_, i) => i / 100);
const BUILD_PROJECTS = [
  { id: "stagesignal", group: "academic" },
  { id: "netflix", group: "academic" },
  { id: "cornell-dining", group: "academic" },
  { id: "commence", group: "vibe" },
  { id: "concert-queen", group: "vibe" },
] as const;

function TypeWriter({ text }: { text: string }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        obs.disconnect();
        let i = 0;
        const timer = setInterval(() => { i++; setCount(i); if (i >= text.length) clearInterval(timer); }, 100);
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [text]);
  return (
    <span ref={elRef}>
      {text.slice(0, count)}
      {count < text.length && <span className="opacity-40 animate-pulse">_</span>}
    </span>
  );
}

function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const isHover = useRef(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const onOver = (e: MouseEvent) => {
      isHover.current = !!(e.target as Element).closest('a,button,[role="button"],input,textarea,select');
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    let raf: number;
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.13;
      ring.current.y += (pos.current.y - ring.current.y) * 0.13;
      const scale = isHover.current ? 1.8 : 1;
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px,${pos.current.y - 4}px) scale(${isHover.current ? 2 : 1})`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${ring.current.x - 16}px,${ring.current.y - 16}px) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseover', onOver); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{ willChange: 'transform', transition: 'transform 60ms linear' }}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999]" />
      <div ref={ringRef} style={{ willChange: 'transform', transition: 'transform 0.08s ease' }}
        className="fixed top-0 left-0 w-8 h-8 border border-black rounded-full pointer-events-none z-[9999]" />
    </>
  );
}

function useActiveCard(count: number) {
  const refs = useRef<(HTMLDivElement | null)[]>(Array(count).fill(null));
  const ratios = useRef<number[]>(Array(count).fill(0));
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const setRef = (i: number) => (el: HTMLDivElement | null) => {
    refs.current[i] = el;
  };

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          ratios.current[i] = entry.intersectionRatio;
          const max = Math.max(...ratios.current);
          const winner = max > 0 ? ratios.current.indexOf(max) : -1;
          setActiveIndex(prev => (prev === winner ? prev : winner));
        },
        { threshold: RATIO_THRESHOLDS }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, []);

  return { setRef, activeIndex };
}

type ActiveSection = 'about' | 'work' | 'writing' | 'builds' | 'creative' | null;

function HomePage({ onEnter }: { onEnter: (s: NonNullable<ActiveSection>) => void }) {
  const { t } = useLang();
  const [heroCopied, setHeroCopied] = React.useState(false);
  const copyHeroEmail = () => {
    navigator.clipboard.writeText('scarletzhan0724@gmail.com');
    setHeroCopied(true);
    setTimeout(() => setHeroCopied(false), 2000);
  };
  const ENTRIES = [
    { id: 'about'    as const, sublabel: t('nav_about_sublabel'),   label: t('nav_about_label'),   desc: t('nav_about_desc')    },
    { id: 'writing'  as const, sublabel: t('nav_brand_sublabel'),   label: t('nav_brand_label'),   desc: t('nav_brand_desc')    },
    { id: 'builds'   as const, sublabel: t('nav_ai_sublabel'),      label: t('nav_ai_label'),      desc: t('nav_ai_desc')       },
    { id: 'creative' as const, sublabel: t('nav_creative_sublabel'),label: t('nav_creative_label'),desc: t('nav_creative_desc') },
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-white text-black overflow-y-auto outline-none"
    >
      <div className="min-h-screen flex flex-col md:flex-row">
      {/* ── Left: hero content ── */}
      <div className="flex-1 relative flex flex-col justify-end pb-14 px-10 pt-16 md:pt-6 border-r border-black/10 min-h-0 overflow-hidden">
        {/* Vinyl BGM player */}
        <div className="mb-10">
          <VinylPlayer />
        </div>
        {/* Character illustration */}
        <motion.img
          src="https://portfolio-showcase-scarletzhan0724.replit.app/images/scarlet-character.png"
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-6 top-6 h-[clamp(160px,52vw,200px)] object-contain pointer-events-none select-none md:bottom-[8%] md:right-0 md:top-auto md:h-[78vh]"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-mono text-xs tracking-[0.3em] text-[#777] uppercase mb-8"
        >
          SCARLET.DESIGN
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-[7.5vw] leading-[0.88] tracking-tighter uppercase flex flex-col"
        >
          <span>Scarlet</span>
          <div className="flex items-center gap-4 md:gap-8">
            <span style={{ WebkitTextStroke: "1px black", color: "transparent" }}>Zhan</span>
            <span className="text-3xl md:text-6xl font-serif italic font-normal text-black bg-primary px-2">湛佳妮</span>
          </div>
        </motion.h1>
        <p className="relative z-10 mt-6 inline-flex max-w-[29rem] border-l-[3px] border-primary bg-white/95 px-3 py-2 font-mono text-xs font-semibold leading-relaxed tracking-wide text-black sm:text-sm md:text-base">
          {t('home_positioning')}
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-5 border-t border-black/15 pt-6"
        >
          <p className="max-w-sm text-base text-[#333] font-light leading-relaxed">
            {t('home_bio')}
          </p>
          <div className="flex gap-3">
            <a href="https://www.linkedin.com/in/superscarlet/" target="_blank" rel="noreferrer" data-testid="link-linkedin"
               className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300">
              <Linkedin className="w-4 h-4" />
            </a>
            <button onClick={copyHeroEmail} data-testid="link-email" title={heroCopied ? t('footer_copied') : t('copy_email')}
               className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300">
              {heroCopied ? <span className="text-[10px] font-bold">✓</span> : <Mail className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>
      </div>

      {/* ── Right: 4 entry buttons ── */}
      <div className="md:w-[38%] flex flex-col border-t md:border-t-0 border-black/10">
        {ENTRIES.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onEnter(item.id)}
            className={`flex-1 relative overflow-hidden flex items-center justify-between px-10 border-b border-black/10 group text-left min-h-[80px] ${item.id === 'writing' ? 'border-l-4 border-l-primary bg-primary/[0.06]' : ''}`}
          >
            <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <div className="relative z-10">
              <div className="font-mono text-[10px] text-[#777] tracking-[0.25em] uppercase mb-1">{item.sublabel}</div>
              <div className="font-display font-bold text-2xl md:text-3xl text-black leading-tight">{item.label}</div>
              <div className="text-[#555] text-xs mt-1 font-light tracking-wide">{item.desc}</div>
            </div>
            <ArrowUpRight className="relative z-10 w-5 h-5 text-black/25 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-6" />
          </motion.button>
        ))}
      </div>
      </div>
      <Footer />
    </motion.div>
  );
}

function SectionPage({
  children,
  onBack,
  onNavigate,
  active,
  backLabel,
  scrollKey,
}: {
  children: React.ReactNode;
  onBack: () => void;
  onNavigate: (section: ActiveSection) => void;
  active: Exclude<ActiveSection, null>;
  backLabel?: string;
  scrollKey?: string;
}) {
  const { t, toggleLang } = useLang();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [scrollKey]);
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      ref={scrollRef}
      className="fixed inset-0 overflow-x-hidden overflow-y-auto outline-none"
    >
      <header className="sticky top-0 z-50 border-b border-black/10 bg-primary px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <button
            onClick={onBack}
            className="order-1 flex min-h-9 max-w-full items-center gap-2 border border-black px-3 py-2 font-mono text-[10px] tracking-wide text-black transition-colors hover:bg-black hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:px-4 sm:text-xs"
          >
            {backLabel ?? t('back')}
          </button>
          <nav
            aria-label={t('inner_nav_aria')}
            className="order-3 flex w-full min-w-0 flex-wrap gap-1 md:order-2 md:w-auto md:flex-1 md:justify-center"
          >
            {([
              { target: null, label: t('nav_home_label'), id: 'home' },
              { target: 'about', label: t('nav_about_label'), id: 'about' },
              { target: 'writing', label: t('nav_brand_label'), id: 'writing' },
              { target: 'builds', label: t('nav_ai_label'), id: 'builds' },
              { target: 'creative', label: t('nav_creative_label'), id: 'creative' },
            ] as { target: ActiveSection; label: string; id: string }[]).map((item) => (
              <button
                key={item.id}
                type="button"
                data-testid={`inner-nav-${item.id}`}
                aria-current={active === item.target ? 'page' : undefined}
                onClick={() => onNavigate(item.target)}
                className={`min-h-9 max-w-full whitespace-nowrap border px-2.5 py-1.5 font-mono text-[10px] tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:px-3 sm:text-[11px] ${
                  active === item.target
                    ? 'border-black bg-black text-primary'
                    : 'border-black/20 text-black hover:bg-black/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            onClick={toggleLang}
            className="order-2 min-h-9 border border-black/40 px-3 py-1.5 font-mono text-[10px] tracking-widest transition-colors hover:bg-black hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:order-3"
          >
            {t('toggle')}
          </button>
        </div>
      </header>
      {children}
    </motion.div>
  );
}

function Marquee() {
  const items = [
    "品牌策划", "Brand Strategy",
    "内容创作", "Content Creation",
    "原创音乐", "Original Music",
    "视觉审美", "Visual Aesthetics",
    "AI 原住民", "AI Native",
    "跨文化叙事", "Cross-Cultural Narrative",
  ];
  const duplicated = [...items, ...items];

  return (
    <div className="w-full bg-black py-4 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-content flex gap-10 items-center">
          {duplicated.map((item, i) => (
            <React.Fragment key={i}>
              <span className="font-mono text-sm md:text-base text-primary whitespace-nowrap tracking-[0.2em] uppercase">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  const { t, lang } = useLang();
  const heading = t('about_overview_heading');
  const chineseHeadingLines = lang === 'zh' ? heading.split('，') : [];

  return (
    <section id="about" className="bg-white text-black">
      <div className="flex min-h-[calc(100svh-59px)] flex-col items-center px-6 py-10 md:px-10 md:py-12">
        <div className="mx-auto grid w-full max-w-[1200px] flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div className="mx-auto flex h-[230px] w-[135px] items-center justify-center sm:h-[320px] sm:w-[188px] md:h-[420px] md:w-[246px] lg:mx-0 lg:h-[min(68svh,620px)] lg:w-full">
            <img
              src="https://portfolio-showcase-scarletzhan0724.replit.app/images/scarlet-journey-sunny.png"
              alt={t('about_avatar_alt')}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <motion.header
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <h1 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-black sm:text-5xl xl:text-[60px]">
                {lang === 'zh' && chineseHeadingLines.length === 2 ? (
                  <>
                    <span className="block whitespace-nowrap">{chineseHeadingLines[0]}，</span>
                    <span className="block whitespace-nowrap">{chineseHeadingLines[1].trim()}</span>
                  </>
                ) : heading}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-[1.75] text-[#444] xl:text-xl">
                {t('about_intro')}
              </p>
            </motion.header>
          </div>
        </div>
        <a
          href="#journey-story-title"
          onClick={(event) => {
            const storyHeading = document.getElementById('journey-story-title');
            if (!storyHeading) return;
            event.preventDefault();
            storyHeading.focus({ preventScroll: true });
            storyHeading.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              block: 'start',
            });
          }}
          className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-full border border-black/15 bg-white px-4 py-1.5 text-sm font-medium text-black transition-colors hover:border-[#d9ff00] hover:bg-[#f7ffd1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 motion-reduce:transition-none md:mt-3"
        >
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-[#d9ff00] text-lg leading-none"
          >
            ↓
          </span>
          <span>{lang === 'zh' ? '了解转变背后的故事' : 'The story behind this shift'}</span>
        </a>
      </div>

      <article className="mx-auto max-w-[800px] px-6 pb-20 pt-12 md:px-0 md:pt-16">
          <h2
            id="journey-story-title"
            tabIndex={-1}
            className="scroll-mt-[132px] font-display text-2xl font-bold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:scroll-mt-[72px] md:text-3xl"
          >
            {t('about_story_title')}
          </h2>
          <p className="mt-2 text-sm font-light text-[#666] md:text-base">
            {t('about_story_subtitle')}
          </p>
          <div
            id="journey-personal-story"
            role="region"
            aria-labelledby="journey-story-title"
            className="mt-8 space-y-6 text-base font-light leading-[1.85] text-[#333] md:text-lg"
          >
            {([
              t('about_story_p1'),
              t('about_story_p2'),
              t('about_story_opening_p3'),
              t('about_story_opening_p4'),
              t('about_story_p4'),
              t('about_story_p5'),
              t('about_story_p6'),
              t('about_story_p7'),
              t('about_story_p8'),
            ] as string[]).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
      </article>
    </section>
  );
}

function Work({ showIntro = true }: { showIntro?: boolean } = {}) {
  const { t, lang } = useLang();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { setRef, activeIndex } = useActiveCard(3);

  const gallery = [
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-main-poster.png",    label: t('kent_gallery_1') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-judge-cards.png",    label: t('kent_gallery_2') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-work-badge.png",     label: t('kent_gallery_3') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-7.png",              label: t('kent_gallery_4') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-award.png",          label: t('kent_gallery_5') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-ribbon.png",         label: t('kent_gallery_6') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-venue-backdrop.png", label: t('kent_gallery_7') },
    { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-large-screen.png",   label: t('kent_gallery_8') },
  ];

  const lightbox = lightboxIndex !== null ? gallery[lightboxIndex] : null;
  const goNext = (e?: React.MouseEvent) => { e?.stopPropagation(); setLightboxIndex(i => i !== null ? (i + 1) % gallery.length : null); };
  const goPrev = (e?: React.MouseEvent) => { e?.stopPropagation(); setLightboxIndex(i => i !== null ? (i - 1 + gallery.length) % gallery.length : null); };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goNext();
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev();
      else if (e.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  const media = [
    { name: "上海观察", en: "Shobserver", url: "https://www.shobserver.com/staticsg/res/html/web/newsDetail.html?id=947967" },
    { name: "上海新闻综合频道", en: "SH News Channel", url: "https://www.shxwcb.com/#/detail/879815692D763B1819040EC69D24CC29DD6A45754892EAB9936A95E9CE81B16C" },
    { name: "文汇报", en: "Wen Wei Po", url: "https://www.wenweipo.com/s/202507/17/AP68786e4fe4b0df560312ac10.html" },
  ];

  return (
    <section id="work" className={`${showIntro ? "py-32" : "py-16 md:py-24"} bg-white border-t border-black/10`}>
      <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
        {showIntro ? (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-8"
          >
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter uppercase text-black">{t('work_title_1')}<br /><span style={{ WebkitTextStroke: "1px black", color: "transparent" }}>{t('work_title_2')}</span></h2>
            <p className="max-w-xs text-black/50 leading-relaxed">{t('work_desc')}</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 border-b border-black/15 pb-8"
          >
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tighter uppercase leading-none">{t('category_marketing')}</h1>
          </motion.div>
        )}

        <div ref={setRef(0)}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`border border-black/10 bg-zinc-900 p-8 md:p-12 mb-4 transition-all duration-700 ${activeIndex === 0 ? "grayscale-0 brightness-100" : "grayscale brightness-0"}`}
        >
          {/* ── 顶部：标题 (左) + Impact数据 (右) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-0">
            {/* 左：标题区 */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1 border border-primary text-primary text-xs font-mono tracking-wider">{t('kent_city')}</span>
                <span className="px-3 py-1 border border-white/20 text-white/80 text-xs font-mono tracking-wider">{t('kent_company')}</span>
                <span className="px-3 py-1 border border-white/20 text-white/80 text-xs font-mono tracking-wider">{t('label_professional_experience')}</span>
              </div>
              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-3">
                {t('kent_title').split('\n').map((line, i) => <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>)}
              </h3>
              <p className="text-white/80 font-mono text-sm mb-8">{t('kent_subtitle')}</p>
              <div className="grid grid-cols-2 gap-8 text-white/85 leading-relaxed text-sm">
                <div className="space-y-3">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">{t('label_what_i_did')}</p>
                  <p>{t('kent_did_1')}</p>
                  <p>{t('kent_did_2')}</p>
                </div>
                <div className="space-y-3">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">{t('label_what_i_learned')}</p>
                  <p>{t('kent_learned_1')}</p>
                  <p>{t('kent_learned_2')}</p>
                </div>
              </div>
            </div>

            {/* 右：Impact 数据 + 媒体链接 */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-4">{t('label_impact')}</p>
                <div className="grid grid-cols-2 gap-px bg-white/10">
                  {[
                    { num: "3", unit: "", label: t('kent_stat_1') },
                    { num: "40", unit: "%", label: t('kent_stat_2') },
                    { num: "36", unit: "%", label: t('kent_stat_3') },
                    { num: "5", unit: "", label: t('kent_stat_4') },
                  ].map(({ num, unit, label }) => (
                    <div key={label} className="bg-zinc-900 px-4 py-5">
                      <p className="font-display font-bold text-3xl text-white leading-none mb-2">
                        {num}<span className="text-lg text-primary">{unit}</span>
                      </p>
                      <p className="font-mono text-[10px] text-white/80 tracking-wider leading-relaxed">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-3">{t('label_media_coverage')}</p>
                <div className="flex flex-col gap-2">
                  {media.map(m => (
                    <a key={m.name} href={m.url} target="_blank" rel="noreferrer"
                      data-testid={`link-media-${m.en}`}
                      className="flex items-center justify-between border border-white/10 bg-white/5 px-4 py-3 hover:border-primary hover:bg-primary hover:text-black transition-all duration-200 group/media"
                    >
                      <span className="font-display font-medium text-sm">{lang === 'en' ? m.en : m.name}</span>
                      <ArrowUpRight className="w-4 h-4 text-primary group-hover/media:text-black transition-colors shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Campaign Assets ── */}
          <div className="border-t border-white/10 mt-10 pt-10">
            <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-5">{t('label_campaign_assets')}</p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {gallery.map((item, i) => (
                <button key={item.src} onClick={() => setLightboxIndex(i)} title={item.label}
                  className="group relative shrink-0 w-28 h-28 overflow-hidden border border-white/10 hover:border-primary transition-colors cursor-zoom-in"
                >
                  <img src={item.src} alt={item.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-[10px] font-mono text-center px-1 leading-tight">{item.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
        </div>

        {/* Theatr App */}
        <div ref={setRef(1)}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`border border-black/10 bg-zinc-900 p-8 md:p-12 mt-4 transition-all duration-700 ${activeIndex === 1 ? "grayscale-0 brightness-100" : "grayscale brightness-0"}`}
        >
          {/* ── 顶部：标题 (左) + Impact数据 (右) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-0">
            {/* 左：标题区 */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1 border border-primary text-primary text-xs font-mono tracking-wider">{t('theatr_city')}</span>
                <span className="px-3 py-1 border border-white/20 text-white/80 text-xs font-mono tracking-wider">{t('label_professional_experience')}</span>
                <span className="px-3 py-1 border border-white/20 text-white/80 text-xs font-mono tracking-wider">{t('label_marketing_intern')}</span>
              </div>
              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-3">
                Theatr App
              </h3>
              <p className="text-white/80 font-mono text-sm mb-8">{t('theatr_subtitle')}</p>
              <div className="grid grid-cols-2 gap-8 text-white/85 leading-relaxed text-sm">
                <div className="space-y-3">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">{t('label_what_i_did')}</p>
                  <p>{t('theatr_did_1')}</p>
                  <p>{t('theatr_did_2')}</p>
                </div>
                <div className="space-y-3">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">{t('label_what_i_learned')}</p>
                  <p>{t('theatr_learned_1')}</p>
                  <p>{t('theatr_learned_2')}</p>
                  <p>{t('theatr_learned_3')}</p>
                </div>
              </div>
            </div>

            {/* 右：Impact 数据 */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-4">{t('label_impact')}</p>
                <div className="grid grid-cols-2 gap-px bg-white/10">
                  {[
                    { num: "2,228", unit: "", label: t('theatr_stat_1') },
                    { num: lang === 'en' ? "20" : "2", unit: lang === 'en' ? "K" : "万", label: t('theatr_stat_2') },
                    { num: "3000", unit: "+", label: t('theatr_stat_3') },
                    { num: "200", unit: "+", label: t('theatr_stat_4') },
                  ].map(({ num, unit, label }) => (
                    <div key={label} className="bg-zinc-900 px-4 py-5">
                      <p className="font-display font-bold text-3xl text-white leading-none mb-2">
                        {num}<span className="text-lg text-primary">{unit}</span>
                      </p>
                      <p className="font-mono text-[10px] text-white/80 tracking-wider leading-relaxed">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-3">{t('theatr_platforms')}</p>
                <div className="flex flex-col gap-2">
                  {[
                    { name: "Instagram", url: "https://www.instagram.com/theatr.app?igsh=ZGpiMzE3Z3prbDg3" },
                    { name: lang === 'zh' ? "小红书" : "RedNote", url: "https://xhslink.com/m/8q1LoZiaQMn" },
                  ].map(link => (
                    <a key={link.name} href={link.url} target="_blank" rel="noreferrer"
                      className="flex items-center justify-between border border-white/10 bg-white/5 px-4 py-3 hover:border-primary hover:bg-primary hover:text-black transition-all duration-200 group/media"
                    >
                      <span className="font-display font-medium text-sm">{link.name}</span>
                      <ArrowUpRight className="w-4 h-4 text-primary group-hover/media:text-black transition-colors shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Campaign Assets ── */}
          <div className="border-t border-white/10 mt-10 pt-10">
            <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-5">{t('label_campaign_assets')}</p>
            <div className="flex gap-4">
              <a
                href="https://drive.google.com/file/d/1H9mxVu2DGX4nzecCdFYRfpstK0Rr6Ruq/view"
                target="_blank"
                rel="noreferrer"
                className="group/video shrink-0 w-72 h-40 border border-white/10 overflow-hidden relative block"
              >
                <img src="https://portfolio-showcase-scarletzhan0724.replit.app/images/theatr-video-cover.png" alt={t('theatr_video_label')} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover/video:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 border border-white/40 flex items-center justify-center group-hover/video:bg-primary group-hover/video:border-primary transition-colors">
                    <span className="text-white group-hover/video:text-black text-lg ml-1">▶</span>
                  </div>
                </div>
              </a>
              <div className="shrink-0 h-32 overflow-hidden border border-primary/40 bg-black flex items-center px-6 max-w-xs">
                <p className="font-serif italic text-primary text-sm leading-snug">
                  {lang === 'zh'
                    ? '「数字大不一定等于有价值，一个小而粘的社群，往往比一个大而散的粉丝池更能推动真实的商业结果。」'
                    : '"Big numbers don\'t always mean value. A small, sticky community often drives more real results than a large, scattered follower pool."'}
                </p>
              </div>
            </div>
          </div>

        </motion.div>
        </div>

        {/* Jambox case */}
        <div ref={setRef(2)}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`border border-black/10 bg-zinc-900 p-8 md:p-12 mt-4 transition-all duration-700 ${activeIndex === 2 ? "grayscale-0 brightness-100" : "grayscale brightness-0"}`}
        >
          {/* ── 顶部：标题 (左) + Impact数据 (右) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* 左：标题区 */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1 border border-primary text-primary text-xs font-mono tracking-wider">{t('jambox_city')}</span>
                <span className="px-3 py-1 border border-white/20 text-white/80 text-xs font-mono tracking-wider">{t('label_professional_experience')}</span>
                <span className="px-3 py-1 border border-white/20 text-white/80 text-xs font-mono tracking-wider">{t('label_marketing_intern')}</span>
              </div>
              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-3">
                Jambox Entertainment<br />Studio
              </h3>
              <p className="text-white/80 font-mono text-sm mb-8">{t('jambox_subtitle')}</p>
              <div className="grid grid-cols-2 gap-8 text-white/85 leading-relaxed text-sm">
                <div className="space-y-3">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">{t('label_what_i_did')}</p>
                  <p>{t('jambox_did_1')}</p>
                  <p>{t('jambox_did_2')}</p>
                </div>
                <div className="space-y-3">
                  <p className="font-mono text-xs text-primary tracking-widest uppercase">{t('label_what_i_learned')}</p>
                  <p>{t('jambox_learned_1')}</p>
                  <p>{t('jambox_learned_2')}</p>
                </div>
              </div>
            </div>

            {/* 右：Impact 数据 + 平台链接 */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-4">{t('label_impact')}</p>
                <div className="grid grid-cols-2 gap-px bg-white/10">
                  {[
                    { num: "34.6", unit: "%", label: t('jambox_stat_1') },
                    { num: "4k", unit: "+", label: t('jambox_stat_2') },
                    { num: "3,764", unit: "", label: t('jambox_stat_3') },
                    { num: "4k", unit: "+", label: t('jambox_stat_4') },
                  ].map(({ num, unit, label }) => (
                    <div key={label} className="bg-zinc-900 px-4 py-5">
                      <p className="font-display font-bold text-3xl text-white leading-none mb-2">
                        {num}<span className="text-lg text-primary">{unit}</span>
                      </p>
                      <p className="font-mono text-[10px] text-white/80 tracking-wider leading-relaxed">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-3">{t('jambox_platforms')}</p>
                <div className="flex flex-col gap-2">
                  {[
                    { name: t('jambox_link_website'), url: "https://jamboxstudio.com" },
                    { name: "Instagram Reel", url: "https://www.instagram.com/reel/DWFEgqiiWXk/?igsh=enV4ZzFseHl0MTZ3" },
                  ].map(link => (
                    <a key={link.name} href={link.url} target="_blank" rel="noreferrer"
                      className="flex items-center justify-between border border-white/10 bg-white/5 px-4 py-3 hover:border-primary hover:bg-primary hover:text-black transition-all duration-200 group/media"
                    >
                      <span className="font-display font-medium text-sm">{link.name}</span>
                      <ArrowUpRight className="w-4 h-4 text-primary group-hover/media:text-black transition-colors shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Campaign Assets ── */}
          <div className="border-t border-white/10 mt-10 pt-10">
            <p className="font-mono text-xs text-white/80 tracking-widest uppercase mb-5">{t('label_campaign_assets')}</p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {[
                { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/jambox-aweber-campaign.png", label: t('jambox_gallery_1') },
                { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/jambox-aweber-subscribers.png", label: t('jambox_gallery_2') },
                { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/jambox-email-content.png", label: t('jambox_gallery_3') },
                { src: "https://portfolio-showcase-scarletzhan0724.replit.app/images/jambox-instagram.png", label: t('jambox_gallery_4') },
              ].map(({ src, label }) => (
                <div key={src} className="shrink-0 w-28 h-28 overflow-hidden border border-white/10 relative group/thumb">
                  <img src={src} alt={label} className="w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-end p-1.5">
                    <span className="text-white text-[10px] font-mono leading-tight">{label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-white/50 tracking-widest">
                  {lightbox.label}
                  <span className="ml-3 text-white/30">{lightboxIndex + 1} / {gallery.length}</span>
                </span>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="text-white/60 hover:text-primary transition-colors font-mono text-xs tracking-widest border border-white/20 hover:border-primary px-3 py-1.5"
                >
                  {t('lightbox_close')}
                </button>
              </div>
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={lightbox.src}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.2 }}
                    src={lightbox.src}
                    alt={lightbox.label}
                    className="w-full h-full object-contain max-h-[80vh]"
                  />
                </AnimatePresence>
                {/* Prev arrow */}
                <button
                  onClick={goPrev}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary hover:text-primary text-white/60 transition-all"
                >
                  ←
                </button>
                {/* Next arrow */}
                <button
                  onClick={goNext}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary hover:text-primary text-white/60 transition-all"
                >
                  →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Writing({ mode }: { mode: 'automation' | 'builds' }) {
  const { t, lang } = useLang();
  const [commenceOpen, setCommenceOpen] = useState(false);
  const [ssOpen, setSsOpen] = useState(false);
  const [cqOpen, setCqOpen] = useState(false);
  const [foodOpen, setFoodOpen] = useState<'report' | 'menu' | null>(null);
  const isBuilds = mode === 'builds';
  const academicProjectCount = BUILD_PROJECTS.filter(project => project.group === 'academic').length;
  const vibeProjectCount = BUILD_PROJECTS.filter(project => project.group === 'vibe').length;
  const automationCases = [
    {
      id: 'report' as const,
      title: t('food_title'),
      tag: t('food_tag'),
      desc: t('food_desc'),
      stats: [
        [t('food_stat_1_value'), t('food_stat_1_label')],
        [t('food_stat_2_value'), t('food_stat_2_label')],
        [t('food_stat_3_value'), t('food_stat_3_label')],
      ],
    },
    {
      id: 'menu' as const,
      title: t('menu_title'),
      tag: t('menu_tag'),
      desc: t('menu_desc'),
      stats: [
        [t('menu_stat_4_value'), t('menu_stat_4_label')],
      ],
    },
  ];
  const foodCase = automationCases.find(item => item.id === foodOpen);
  return (
    <section
      id={isBuilds ? 'builds' : 'writing'}
      className={`${isBuilds ? 'pt-12 pb-20 md:pt-16 md:pb-24 xl:pt-20 xl:pb-28' : 'py-32'} px-6 md:px-12 bg-white text-black`}
    >
      <div className="max-w-[1600px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={isBuilds ? "mb-8" : "mb-16"}
        >
          {isBuilds ? (
            <>
              <h2 className="font-display font-bold text-4xl tracking-tight md:text-6xl xl:text-7xl">{t('builds_heading')}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-black/65 md:text-base">
                {academicProjectCount} {t('builds_count_academic')}
                <span className="px-2 text-black/35">·</span>
                {vibeProjectCount} {t('builds_count_vibe')}
              </p>
            </>
          ) : (
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter uppercase">{t('ai_title_1')}<br /><span className="text-primary">{t('ai_title_2')}</span></h2>
          )}
        </motion.div>

        <div className={`grid grid-cols-1 md:grid-cols-3 ${isBuilds ? 'gap-8' : 'gap-12'}`}>
          {isBuilds && (
            <>
          <section aria-labelledby="academic-projects-heading" className="md:col-span-3">
            <div className="mb-5">
              <h3 id="academic-projects-heading" className="font-display text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl xl:text-5xl">{t('builds_academic_heading')}</h3>
              <p className="mt-2 max-w-2xl text-base leading-7 text-black/60 md:text-lg">{t('builds_academic_subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* StageSignal Studio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group h-full"
          >
            <article className="flex h-full flex-col border border-black/10 bg-white p-5 transition-colors duration-300 group-hover:border-primary md:p-6">
              <div className="mb-5 aspect-[16/10] overflow-hidden bg-[#f4f1e8]">
                <img src="https://portfolio-showcase-scarletzhan0724.replit.app/images/stagesignal-2.png" alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>
              <span className="mb-3 inline-flex w-fit border border-black/15 px-2.5 py-1 font-mono text-[10px] tracking-wide text-black/65">{t('ss_academic_label')}</span>
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">StageSignal Studio</h3>
              <p className="mt-3 flex-1 text-base leading-7 text-black/70">{t('ss_desc')}</p>
              <button onClick={() => setSsOpen(true)} className="mt-6 flex w-full items-center justify-between gap-3 border border-black/20 px-4 py-3 text-left text-black/85 transition-colors hover:border-primary hover:bg-primary hover:text-black">
                <span className="font-mono text-sm tracking-wide">{t('builds_open_project')}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
            </article>
          </motion.div>

          {/* StageSignal 详情弹层 */}
          <AnimatePresence>
            {ssOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
                style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
                onClick={() => setSsOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white text-black max-w-3xl w-full max-h-[85vh] overflow-y-auto"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="sticky top-0 bg-white border-b border-black/10 px-8 py-5 flex items-center justify-between z-10">
                    <div>
                      <span className="font-mono text-xs text-[#666] tracking-widest uppercase">{t('ss_year_tag')}</span>
                      <h3 className="font-display font-bold text-xl">StageSignal Studio</h3>
                    </div>
                    <button onClick={() => setSsOpen(false)} className="w-9 h-9 flex items-center justify-center border border-black/10 hover:bg-primary transition-colors text-black font-mono text-sm">✕</button>
                  </div>

                  <div className="px-8 py-10 space-y-12">
                    {/* Problem */}
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_problem')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('ss_problem')}</p>
                    </div>

                    {/* Solution */}
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_solution')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('ss_solution')}</p>
                    </div>

                    {/* Outcome */}
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_outcome')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <ul className="space-y-3">
                        {[t('ss_outcome_1'), t('ss_outcome_2'), t('ss_outcome_3'), t('ss_outcome_4')].map((item: string) => (
                          <li key={item} className="flex items-start gap-3 text-[#333]">
                            <span className="w-1.5 h-1.5 bg-black rounded-full shrink-0 mt-2" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Reflection */}
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_reflection')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('ss_reflection')}</p>
                    </div>

                    {/* CTA */}
                    <div className="pt-4 border-t border-black/10">
                      <a href="https://jiani-zhan.github.io/stagesignal-studio/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 font-mono text-sm tracking-wide hover:bg-primary hover:text-black transition-colors">
                        {t('ss_cta')} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <NetflixCatalogProject />
          <DiningStudy zh={lang === "zh"} />

            </div>
          </section>

          <section aria-labelledby="vibe-projects-heading" className="md:col-span-3">
            <div className="mb-5">
              <h3 id="vibe-projects-heading" className="font-display text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl xl:text-5xl">{t('builds_vibe_heading')}</h3>
              <p className="mt-2 max-w-2xl text-base leading-7 text-black/60 md:text-lg">{t('builds_vibe_subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Commence */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group h-full"
          >
            <article className="flex h-full flex-col border border-black/10 bg-white p-5 transition-colors duration-300 group-hover:border-primary md:p-6">
              <div className="mb-5 aspect-[16/10] overflow-hidden bg-black">
                <CommenceCoverIllustration />
              </div>
              <span className="mb-3 inline-flex w-fit max-w-full border border-black/15 px-2.5 py-1 font-mono text-[10px] leading-4 tracking-wide text-black/65">{t('cm_tag')}</span>
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">Commence</h3>
              <p className="mt-3 flex-1 text-base leading-7 text-black/70">{t('cm_desc')}</p>
              <button onClick={() => setCommenceOpen(true)} className="mt-6 flex w-full items-center justify-between gap-3 border border-black/20 px-4 py-3 text-left text-black/85 transition-colors hover:border-primary hover:bg-primary hover:text-black">
                <span className="font-mono text-sm tracking-wide">{t('builds_open_project')}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
            </article>
          </motion.div>

          {/* Commence 详情弹层 */}
          <AnimatePresence>
            {commenceOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
                style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
                onClick={() => setCommenceOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white text-black max-w-3xl w-full max-h-[85vh] overflow-y-auto"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="sticky top-0 bg-white border-b border-black/10 px-8 py-5 flex items-center justify-between z-10">
                    <div>
                      <span className="font-mono text-xs text-[#666] tracking-widest uppercase">{t('cm_tag')}</span>
                      <h3 className="font-display font-bold text-xl">Commence</h3>
                    </div>
                    <button onClick={() => setCommenceOpen(false)} className="w-9 h-9 flex items-center justify-center border border-black/10 hover:bg-primary transition-colors text-black font-mono text-sm">✕</button>
                  </div>
                  <div className="px-8 py-10 space-y-12">
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_problem')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cm_problem')}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_solution')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cm_solution')}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_outcome')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cm_outcome')}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_reflection')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <div className="space-y-4 text-[#333] leading-relaxed">
                        <p>{t('cm_reflection_1')}</p>
                        <p>{t('cm_reflection_2')}</p>
                        <p>{t('cm_reflection_3')}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_my_perspective')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cm_perspective')}</p>
                    </div>
                    <div className="pt-4 border-t border-black/10">
                      <a href="https://talent-matchmaker-vinxu0213.replit.app/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 font-mono text-sm tracking-wide hover:bg-primary hover:text-black transition-colors">
                        {t('cm_cta')} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 演唱会女王 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group h-full"
          >
            <article className="flex h-full flex-col border border-black/10 bg-white p-5 transition-colors duration-300 group-hover:border-primary md:p-6">
              <div className="mb-5 aspect-[16/10] overflow-hidden bg-black">
                <ConcertQueenCoverIllustration />
              </div>
              <span className="mb-3 inline-flex w-fit max-w-full border border-black/15 px-2.5 py-1 font-mono text-[10px] leading-4 tracking-wide text-black/65">{t('cq_tag')}</span>
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">{t('cq_title')}</h3>
              <p className="mt-3 flex-1 text-base leading-7 text-black/70">{t('cq_desc')}</p>
              <button onClick={() => setCqOpen(true)} className="mt-6 flex w-full items-center justify-between gap-3 border border-black/20 px-4 py-3 text-left text-black/85 transition-colors hover:border-primary hover:bg-primary hover:text-black">
                <span className="font-mono text-sm tracking-wide">{t('builds_open_project')}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
            </article>
          </motion.div>

          {/* Concert Queen 详情弹层 */}
          <AnimatePresence>
            {cqOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
                style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
                onClick={() => setCqOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white text-black max-w-3xl w-full max-h-[85vh] overflow-y-auto"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="sticky top-0 bg-white border-b border-black/10 px-8 py-5 flex items-center justify-between z-10">
                    <div>
                      <span className="font-mono text-xs text-[#666] tracking-widest uppercase">{t('cq_tag')}</span>
                      <h3 className="font-display font-bold text-xl">{t('cq_title')}</h3>
                    </div>
                    <button onClick={() => setCqOpen(false)} className="w-9 h-9 flex items-center justify-center border border-black/10 hover:bg-primary transition-colors text-black font-mono text-sm">✕</button>
                  </div>
                  <div className="px-8 py-10 space-y-12">
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_problem')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cq_problem')}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_solution')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cq_solution')}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_outcome')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <p className="text-[#333] leading-relaxed">{t('cq_outcome_pre')}<span className="font-medium text-black">{t('cq_outcome_bold')}</span></p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('label_reflection')}</h4>
                      <div className="h-px bg-black/10 mb-6" />
                      <div className="space-y-4 text-[#333] leading-relaxed">
                        <p>{t('cq_reflection_1')}</p>
                        <p>{t('cq_reflection_2')}</p>
                        <p>{t('cq_reflection_3_pre')}<span className="font-medium text-black">{t('cq_reflection_3_bold')}</span></p>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-black/10">
                      <a href="https://code-assistant-scarletzhan0724.replit.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 font-mono text-sm tracking-wide hover:bg-primary hover:text-black transition-colors">
                        {t('cq_cta')} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

            </div>
          </section>
            </>
          )}

          {!isBuilds && (
            <>
          {/* Supply Chain Operations Automation */}
          {automationCases.map(item => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group order-first md:col-span-3"
          >
            <div className="min-h-[420px] bg-black p-8 md:p-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 border border-white/10 group-hover:border-primary group-hover:shadow-[0_0_25px_rgba(212,255,0,0.12)] transition-all duration-300">
              <div>
                <span className="inline-block px-3 py-1 bg-primary text-black text-xs font-mono tracking-wider mb-6">{item.tag}</span>
                <p className="font-mono text-xs tracking-wide text-white/55 mb-5">{t('food_company')}</p>
                <h3 className="font-display font-bold text-4xl md:text-6xl text-white leading-[0.95] max-w-3xl">{item.title}</h3>
                <p className="text-white/80 mt-6 leading-relaxed max-w-2xl">{item.desc}</p>
              </div>
              <div className="flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-px bg-white/10 border border-white/10">
                  {item.stats.map(([value, label]) => (
                    <div key={label} className="bg-black p-5">
                      <p className="font-display font-bold text-2xl text-primary">{value}</p>
                      <p className="font-mono text-[11px] tracking-wider text-white/55 uppercase mt-1">{label}</p>
                    </div>
                  ))}
                </div>
                <button onClick={() => setFoodOpen(item.id)} className="flex items-center justify-between gap-3 border border-white/20 text-white/85 px-4 py-3 hover:border-primary hover:bg-primary hover:text-black transition-colors w-full text-left">
                  <span className="text-sm font-mono tracking-wide">{t('food_btn')}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </motion.div>
          ))}

          {/* Supply Chain Operations Automation 详情弹层 */}
          <AnimatePresence>
            {foodCase && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
                style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
                onClick={() => setFoodOpen(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`bg-white text-black w-full ${foodOpen === 'menu' ? 'max-w-6xl max-h-[92vh]' : 'max-w-3xl max-h-[85vh]'} overflow-y-auto`}
                  onClick={e => e.stopPropagation()}
                >
                  <div className="sticky top-0 bg-white border-b border-black/10 px-8 py-5 flex items-center justify-between z-10">
                    <div>
                      <span className="font-mono text-xs text-[#666] tracking-widest uppercase">{foodCase.tag}</span>
                      <h3 className="font-display font-bold text-xl">{foodCase.title}</h3>
                      <p className="mt-1 font-mono text-[10px] tracking-wide text-[#666]">{t('food_company')}</p>
                    </div>
                    <button onClick={() => setFoodOpen(null)} className="w-9 h-9 flex items-center justify-center border border-black/10 hover:bg-primary transition-colors text-black font-mono text-sm">✕</button>
                  </div>
                  {foodOpen === 'menu' ? (
                    <MenuAutomationCaseStudy />
                  ) : (
                  <div className="px-6 py-8 md:px-10 md:py-10 space-y-10">
                    <div className="space-y-8">
                      <section aria-labelledby="report-problem-heading">
                        <h4 id="report-problem-heading" className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('food_label_context')}</h4>
                        <div className="h-px bg-black/10 mb-5" />
                        <p className="text-base leading-7 text-[#333]">{t('food_project_1_context')}</p>
                      </section>
                      <section aria-labelledby="report-role-heading">
                        <h4 id="report-role-heading" className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('food_label_role')}</h4>
                        <div className="h-px bg-black/10 mb-5" />
                        {foodOpen === 'report' ? (
                          <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-[#333]">
                            <li>{t('food_project_1_role_step_1')}</li>
                            <li>{t('food_project_1_role_step_2')}</li>
                            <li>{t('food_project_1_role_step_3')}</li>
                          </ul>
                        ) : (
                          <p className="text-base leading-7 text-[#333]">{t('food_project_2_role')}</p>
                        )}
                      </section>
                      <section aria-labelledby="report-result-heading">
                        <h4 id="report-result-heading" className="font-mono text-xs tracking-widest uppercase text-[#666] mb-3">{t('food_label_outcome')}</h4>
                        <div className="h-px bg-black/10 mb-5" />
                        <p className="mb-6 text-base leading-7 text-[#333]">{t('food_project_1_outcome')}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px border border-black/10 bg-black/10">
                          {foodCase.stats.map(([value, label]) => (
                            <div key={label} className="bg-white p-5">
                              <p className="font-display font-bold text-2xl text-black">{value}</p>
                              <p className="font-mono text-[10px] leading-5 tracking-wider text-[#666] uppercase mt-2">{label}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    <section aria-labelledby="report-workflow-heading" className="border-t border-black/15 pt-8">
                      <h4 id="report-workflow-heading" className="font-display font-bold text-2xl">{t('food_workflow_title')}</h4>
                      <p className="mt-2 text-sm leading-6 text-[#666]">{t('food_workflow_note')}</p>
                      <ol className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-5">
                        {[
                          t('food_workflow_step_1'),
                          t('food_workflow_step_2'),
                          t('food_workflow_step_3'),
                          t('food_workflow_step_4'),
                          t('food_workflow_step_5'),
                        ].map((step, index) => (
                          <li key={step} className="flex min-h-[112px] flex-col items-start border border-black/10 bg-[#f8f8f8] p-4">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary font-mono text-sm font-bold text-black">{index + 1}</span>
                            <span className="mt-4 text-base font-medium leading-6 text-[#222]">{step}</span>
                            {index < 4 && <ArrowRight aria-hidden="true" className="mt-3 h-4 w-4 rotate-90 text-primary lg:rotate-0" />}
                          </li>
                        ))}
                      </ol>
                    </section>

                    <details className="group/technical border border-black/15">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-mono text-sm font-bold tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                        {t('food_technical_details')}
                        <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90 text-primary transition-transform group-open/technical:-rotate-90" />
                      </summary>
                      <div className="space-y-4 border-t border-black/10 p-5 text-sm leading-6 text-[#444]">
                        <p>{t('food_project_1_platform')}</p>
                        <p>{t('food_project_1_effort')}</p>
                        <p>{t('food_project_1_solution')}</p>
                        <p>{t('food_reflection')}</p>
                      </div>
                    </details>

                    <div className="border-t border-black/10 pt-6">
                      <span className="inline-flex items-center gap-2 bg-black px-6 py-3 font-mono text-xs uppercase tracking-wider text-white">
                        {t('food_status')}
                      </span>
                    </div>
                  </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

            </>
          )}
        </div>

      </div>
    </section>
  );
}

const MUSIC_PLAY_EVENT = 'portfolio:music-play';

function MusicPlayer({ src, title }: { src: string; title: string }) {
  const { t } = useLang();
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    const pauseOtherPlayer = (event: Event) => {
      const activeAudio = (event as CustomEvent<HTMLAudioElement>).detail;
      if (audio && activeAudio !== audio) audio.pause();
    };
    window.addEventListener(MUSIC_PLAY_EVENT, pauseOtherPlayer);
    return () => {
      window.removeEventListener(MUSIC_PLAY_EVENT, pauseOtherPlayer);
      audio?.pause();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.pause();
    else audio.play().catch(() => setPlaying(false));
  };

  const onTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setCurrentTime(audio.currentTime);
  };

  const onLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration);
  };

  const seekTo = (value: string) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const nextTime = Math.max(0, Math.min(audio.duration, Number(value)));
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="mt-6 w-full max-w-[440px]">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onPlay={event => {
          setPlaying(true);
          window.dispatchEvent(new CustomEvent<HTMLAudioElement>(MUSIC_PLAY_EVENT, { detail: event.currentTarget }));
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setCurrentTime(0);
          if (audioRef.current) audioRef.current.currentTime = 0;
        }}
      />
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${playing ? t('music_pause_label') : t('music_play_label')} ${title}`}
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
            playing ? 'bg-primary text-black' : 'bg-black text-primary'
          }`}
        >
          {playing
            ? <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            : <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          }
        </button>

        <div className="min-w-0 flex-1">
          <div className="relative flex h-8 items-center rounded-sm focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
            <div aria-hidden="true" className="relative h-1 w-full rounded-sm bg-[#e8e8e8]">
              <div className="absolute left-0 top-0 h-full rounded-sm bg-primary" style={{ width: `${progress}%` }} />
              <div
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-black shadow-[0_0_0_3px_rgba(212,255,0,0.2)]"
                style={{ left: `${progress}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration || 1)}
              onChange={event => seekTo(event.currentTarget.value)}
              disabled={!duration}
              aria-label={`${t('music_seek_label')} ${title}`}
              aria-valuetext={`${fmt(currentTime)} / ${duration ? fmt(duration) : '--:--'}`}
              className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[10px] tracking-wide text-[#666]">
            <span>{fmt(currentTime)}</span>
            <span>{duration ? fmt(duration) : '--:--'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NewspaperSongCover() {
  const { t } = useLang();
  const whiteKeyX = Array.from({ length: 12 }, (_, index) => index * 50);
  const blackKeyX = [35, 85, 185, 235, 285, 385, 435, 535, 585];

  return (
    <div className="aspect-square w-full overflow-hidden border border-black/10 bg-[#f0e8d8]">
      <svg
        viewBox="0 0 720 720"
        role="img"
        aria-label={t('newspaper_song_cover_alt')}
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="newspaper-paper-grain" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="5" r="0.7" fill="#514838" opacity="0.12" />
            <circle cx="14" cy="13" r="0.55" fill="#514838" opacity="0.09" />
          </pattern>
          <linearGradient id="newspaper-key-wash" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fffdf6" />
            <stop offset="1" stopColor="#d7cbb6" />
          </linearGradient>
        </defs>
        <rect width="720" height="720" fill="#f0e8d8" />
        <rect width="720" height="720" fill="url(#newspaper-paper-grain)" />
        <rect x="30" y="30" width="660" height="660" fill="none" stroke="#191814" strokeOpacity="0.16" />

        <g fill="none" stroke="#6d6558" strokeOpacity="0.18">
          <path d="M420 105h205M420 121h205M420 137h205M420 153h205M420 169h205" />
          <path d="M420 105c52 0 54 64 0 64" />
        </g>
        <g fill="#191814" opacity="0.7">
          <ellipse cx="491" cy="123" rx="7" ry="5" transform="rotate(-24 491 123)" />
          <path d="M497 122v-39h3v39z" />
          <ellipse cx="551" cy="150" rx="7" ry="5" transform="rotate(-24 551 150)" />
          <path d="M557 149v-48h3v48z" />
        </g>

        <rect x="62" y="72" width="58" height="6" fill="#d4ff00" />
        <text x="62" y="110" fill="#514b42" fontFamily="monospace" fontSize="13" letterSpacing="3">PIANO ARRANGEMENT / 01</text>
        <text x="60" y="205" fill="#191814" fontFamily="Georgia, 'Noto Serif SC', serif" fontSize="76" fontWeight="700">卖报歌</text>
        <text x="66" y="244" fill="#514b42" fontFamily="Georgia, serif" fontSize="18" letterSpacing="3">THE NEWSPAPER SONG</text>
        <path d="M64 269h286" stroke="#191814" strokeOpacity="0.3" />
        <path d="M64 269h74" stroke="#d4ff00" strokeWidth="5" />

        <g transform="translate(56 356) skewX(-5)">
          <rect width="608" height="235" fill="#191814" />
          {whiteKeyX.map(x => (
            <rect key={`white-${x}`} x={x + 4} y="4" width="46" height="224" fill="url(#newspaper-key-wash)" stroke="#8b8170" strokeWidth="1" />
          ))}
          {blackKeyX.map(x => (
            <rect key={`black-${x}`} x={x} y="4" width="29" height="126" fill="#191814" />
          ))}
          <path d="M0 234h608" stroke="#d4ff00" strokeWidth="5" />
        </g>
        <text x="62" y="638" fill="#514b42" fontFamily="monospace" fontSize="12" letterSpacing="2">A FAMILIAR MELODY, REVISITED</text>
        <circle cx="649" cy="635" r="7" fill="#d4ff00" />
      </svg>
    </div>
  );
}

type CreativeCategory = 'marketing' | 'music';

function CreativeCategoryLanding({ onSelect }: { onSelect: (category: CreativeCategory) => void }) {
  const { t } = useLang();
  const categories: { id: CreativeCategory; label: string; subtitle: string; number: string; image: string }[] = [
    { id: 'marketing', label: t('category_marketing'), subtitle: t('category_marketing_sub'), number: '01', image: 'https://portfolio-showcase-scarletzhan0724.replit.app/images/kent-main-poster.png' },
    { id: 'music', label: t('category_music'), subtitle: t('category_music_sub'), number: '02', image: 'https://portfolio-showcase-scarletzhan0724.replit.app/images/music-cover.png' },
  ];
  return (
    <section className="min-h-[calc(100dvh-57px)] bg-white text-black px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-12 md:mb-16 border-b border-black/15 pb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs tracking-[0.28em] uppercase text-black/45">{t('creative_index')}</p>
            <span className="border border-black/15 px-2 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-black/45">{t('creative_non_ai_label')}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tighter uppercase leading-none">
              {t('creative_landing_title_1')}<br /><span style={{ WebkitTextStroke: "1px black", color: "transparent" }}>{t('creative_landing_title_2')}</span>
            </h1>
            <p className="max-w-xs text-black/50 leading-relaxed">{t('creative_landing_subtitle')}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/15">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              onClick={() => onSelect(category.id)}
              data-testid={`category-${category.id}`}
              className="group relative min-h-[260px] md:min-h-[360px] overflow-hidden text-left border-r border-b border-black/15 p-7 md:p-9 flex flex-col justify-between"
            >
              <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <div className="relative z-10 flex items-start justify-between">
                <span className="font-mono text-xs tracking-[0.25em] text-black/45 group-hover:text-black/70">{category.number} / 02</span>
                <ArrowUpRight className="w-5 h-5 text-black/30 group-hover:text-black group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
              </div>
              <div className="relative z-10 mt-7 aspect-[16/9] w-full overflow-hidden border border-black/10 bg-black/5">
                <img
                  src={category.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
              </div>
              <div className="relative z-10">
                <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">{category.label}</h2>
                <p className="mt-3 font-mono text-xs md:text-sm tracking-wide text-black/55">{category.subtitle}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CreativeExploration() {
  const { t, lang } = useLang();
  const [lyricsOpen, setLyricsOpen] = useState(false);

  return (
    <section id="creative" className="py-16 md:py-24 px-6 md:px-12 bg-white text-black border-t border-black/10">
      <div className="max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 border-b border-black/15 pb-8">
          <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tighter uppercase leading-none">
            {t('category_music')}
          </h1>
        </motion.div>

        {/* Top row: cover left, description right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-start">
          {/* Left: cover image */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="aspect-video overflow-hidden bg-black">
              <img src="https://portfolio-showcase-scarletzhan0724.replit.app/images/music-cover.png" alt="A River Carries You to that Sea" className="w-full h-full object-cover opacity-90" />
            </div>
          </motion.div>

          {/* Right: song info */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="bg-primary px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-black">{t('music_nature_label')}</span>
                <span className="font-mono text-xs text-[#777] tracking-widest uppercase">{t('song_genre')}</span>
              </div>
            <h3 className="font-display font-bold text-3xl md:text-4xl mt-3 mb-4 leading-tight">
              A River Carries You<br /><span className="font-serif italic font-normal text-[#444]">to that Sea</span>
            </h3>
            <p className="text-[#444] leading-relaxed mb-6 max-w-md">
              {t('song_desc_1')}<br />{t('song_desc_2')}
            </p>
            <MusicPlayer src="https://portfolio-showcase-scarletzhan0724.replit.app/music/song.mp3" title={t('song_player_title')} />
          </motion.div>
        </div>

        {/* Bottom: full lyrics by section */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-32">
          <p className="font-mono text-xs text-[#777] tracking-widest uppercase mb-10">{t('lyrics_header')}</p>
          <div style={{ overflow: 'hidden', maxHeight: lyricsOpen ? '4000px' : '320px', transition: 'max-height 0.6s ease', position: 'relative' }}>
            {!lyricsOpen && (
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(to bottom, transparent, white)', zIndex: 1, pointerEvents: 'none' }} />
            )}
            <div className="space-y-10">
            {[
              {
                section: { en: "Intro", zh: "前奏" },
                lines: [
                  { en: "I heard you long before I'll hear you once again", zh: "早在我将再次听见你之前，我就已经听见过你" },
                  { en: "But you can never numb my soul", zh: "可你永远无法使我的灵魂麻木" },
                  { en: "Hey you dirty rubble road, it's me", zh: "嘿，你这条肮脏破碎的瓦砾之路，是我" },
                ],
              },
              {
                section: { en: "Verse 1", zh: "主歌一" },
                lines: [
                  { en: "Like a stick tossed to the clouds, does it land on heads or tails?", zh: "像一根被抛向云端的木棍，落下时会是正面还是反面？" },
                  { en: "Like a blind turtle in the tide, does its neck find the wooden hole?", zh: "像潮汐中的一只盲龟，它的脖颈能否恰好穿过那木孔？" },
                  { en: "A river carries you to that sea", zh: "一条河会将你带往那片海" },
                  { en: "Like a potter at his wheel, hear the silence between heartbeats", zh: "像陶匠守着转轮，去听心跳之间的寂静" },
                  { en: "Like a farmer in the field, feel the stillness between waves", zh: "像田里的农人，去感受波浪之间的静止" },
                  { en: "A river carries you to that sea", zh: "一条河会将你带往那片海" },
                ],
              },
              {
                section: { en: "Chorus 1", zh: "副歌一" },
                lines: [
                  { en: "In this life, we're all wandering around", zh: "这一生里，我们都在四处漂泊" },
                  { en: "We're all drifting on this journey with no end", zh: "我们都在这场没有尽头的旅途中飘荡" },
                  { en: "Tracing the first wave but that's nowhere to be found", zh: "追寻第一道浪的来处，却早已无迹可寻" },
                  { en: "Becoming disenchanted — enough to be released", zh: "在幻灭之中渐渐松手，直到得以解脱" },
                ],
              },
              {
                section: { en: "Verse 2", zh: "主歌二" },
                lines: [
                  { en: "The builder of this house should never build again", zh: "建造这间屋子的人，本不该再建第二次" },
                  { en: "With rafters broken down and the roof-tree stripped away", zh: "椽木已断，屋梁也早已被剥落殆尽" },
                  { en: "A river carries you to that sea", zh: "一条河会将你带往那片海" },
                  { en: "Following the ox's foot, a jagged axle on a dusty track", zh: "循着牛蹄的印记，一辆颠簸的车沿着尘土飞扬的小路前行" },
                  { en: "Hauling salt from the tears we've shed, an ocean's weight upon our back", zh: "拖运着我们流下眼泪所结成的盐，背上压着整片海洋的重量" },
                  { en: "A river carries you to that sea", zh: "一条河会将你带往那片海" },
                ],
              },
              {
                section: { en: "Chorus 2", zh: "副歌二" },
                lines: [
                  { en: "In this life, we're all wandering around", zh: "这一生里，我们都在四处漂泊" },
                  { en: "We're all drifting on this journey with no end", zh: "我们都在这场没有尽头的旅途中飘荡" },
                  { en: "Tracing the first wave but it's nowhere to be found", zh: "追寻第一道浪的来处，可它早已无迹可寻" },
                  { en: "Becoming disenchanted", zh: "渐渐幻灭" },
                ],
              },
              {
                section: { en: "Outro", zh: "尾声" },
                lines: [
                  { en: "Together, it was all a mess", zh: "在一起的时候，一切都是一场混乱" },
                  { en: "Together, it was wrong", zh: "在一起的时候，一切都错了" },
                  { en: "When the river flows around, to push you to the sea", zh: "当河流回转，将你推向那片海" },
                  { en: "You've become who you are at the end of the day", zh: "到最后，你已经成为了如今的自己" },
                ],
              },
              {
                section: { en: "Vocal Solo", zh: "人声独唱" },
                lines: [
                  { en: "It was long long way", zh: "那是一段很长很长的路" },
                  { en: "On thin ice, now you flow through my vein", zh: "踏过薄冰，如今你流过我的血脉" },
                  { en: "Stands the castle there", zh: "那座城堡仍伫立在那里" },
                  { en: "Between the hopeful and the hopeless, the end of the day", zh: "在怀抱希望的人与不抱希望的人之间，来到这一天的尽头" },
                  { en: "You moved on, left me dancing alone", zh: "你继续向前，把我独自留在舞步之中" },
                  { en: "We're oceans apart", zh: "我们之间隔着整片海洋" },
                  { en: "Aren't we all baptized under the moon", zh: "难道我们不都是在月光之下受洗的人吗" },
                  { en: "Yeah, Ebbs and Flows", zh: "是啊，潮起潮落" },
                ],
              },
            ].map((block, bi) => (
              <motion.div key={bi} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: bi * 0.05 }}>
                <p className="font-mono text-xs tracking-[0.25em] uppercase text-black font-bold mb-4">{block.section[lang]}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {block.lines.map((line, li) => (
                    <div key={li} className="border-l-2 border-primary/30 pl-4">
                      <p className="font-mono italic text-black text-base leading-relaxed">{line.en}</p>
                      {lang === "zh" && (
                        <p className="text-[#555] text-sm leading-relaxed mt-0.5">{line.zh}</p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
            </div>
          </div>

          <button
            onClick={() => setLyricsOpen(v => !v)}
            style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--app-font-mono)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#000', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontWeight: 600 }}
          >
            <span style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1.5px solid #000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', transition: 'transform 0.3s ease', transform: lyricsOpen ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}>↓</span>
            {lyricsOpen ? t('lyrics_collapse') : t('lyrics_expand')}
          </button>
        </motion.div>

        {/* ── Additional music work ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32 border-t border-black/10 pt-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <NewspaperSongCover />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="min-w-0"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="bg-primary px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-black">{t('music_nature_label')}</span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#777]">{t('newspaper_song_genre')}</span>
              </div>
              <h3 className="mt-3 mb-5 font-display text-3xl font-bold leading-tight md:text-4xl">
                {t('newspaper_song_title')}
              </h3>
              <div className="max-w-xl space-y-4 text-base leading-relaxed text-[#444]">
                <p>{t('newspaper_song_desc_1')}</p>
                <p>{t('newspaper_song_desc_2')}</p>
              </div>
              <p className="mt-6 border-l-2 border-primary pl-3 font-mono text-xs leading-relaxed tracking-wide text-[#666]">
                {t('newspaper_song_credit')}
              </p>
              <MusicPlayer src="https://portfolio-showcase-scarletzhan0724.replit.app/music/newspaper-song-jazz-piano.mp3" title={t('newspaper_song_title')} />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function CreativeWorkSection({
  onBackHome,
  onNavigate,
}: {
  onBackHome: () => void;
  onNavigate: (section: ActiveSection) => void;
}) {
  const { t } = useLang();
  const [category, setCategory] = useState<CreativeCategory | null>(null);
  const categoryContentRef = useRef<HTMLDivElement>(null);

  const handleBack = () => {
    if (category === null) {
      onBackHome();
      return;
    }
    if (category === 'music') {
      categoryContentRef.current?.querySelectorAll('audio').forEach(audio => audio.pause());
    }
    setCategory(null);
  };

  return (
    <SectionPage
      active="creative"
      onNavigate={onNavigate}
      onBack={handleBack}
      backLabel={category ? t('back_categories') : t('back_home')}
      scrollKey={category ?? 'landing'}
    >
      <div ref={categoryContentRef} key={category ?? 'landing'}>
        {category === null && <CreativeCategoryLanding onSelect={setCategory} />}
        {category === 'marketing' && <Work showIntro={false} />}
        {category === 'music' && <CreativeExploration />}
      </div>
    </SectionPage>
  );
}

function Footer() {
  const { t } = useLang();
  const [copied, setCopied] = React.useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText('scarletzhan0724@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <footer className="relative py-24 px-6 md:px-12 bg-black text-white text-center overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[22vw] leading-none text-primary/[0.07] whitespace-nowrap">{t('footer_watermark')}</span>
      </div>
      <div className="max-w-[1600px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-5xl md:text-8xl tracking-tighter uppercase mb-12 text-primary">
            {t('footer_cta')}
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-24">
            <a href="https://www.linkedin.com/in/superscarlet/" target="_blank" rel="noreferrer" data-testid="footer-link-linkedin"
              className="flex items-center gap-3 bg-primary text-black px-8 py-4 hover:bg-primary/80 transition-colors uppercase font-bold tracking-wider text-sm">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <button onClick={copyEmail} data-testid="footer-link-email"
              className="flex items-center gap-3 border-2 border-primary text-primary px-8 py-4 hover:bg-primary hover:text-black transition-colors uppercase font-bold tracking-wider text-sm">
              <Mail className="w-4 h-4" /> {copied ? (t('footer_copied') || 'Copied!') : t('footer_email_btn')}
            </button>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-white/70 font-mono text-xs tracking-widest">
            <p>© 2026 Scarlet Zhan 湛佳妮</p>
            <p className="mt-4 md:mt-0">{t('footer_rights')}</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

function VinylPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.pause();
    else audio.play().catch(() => {});
    setPlaying(p => !p);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', userSelect: 'none' }}>
      <audio ref={audioRef} src="https://portfolio-showcase-scarletzhan0724.replit.app/music/bgm.mp3" loop preload="none" />

      {/* Vinyl disc – click to play/pause */}
      <div
        onClick={toggle}
        style={{ cursor: 'pointer', lineHeight: 0 }}
      >
        <svg
          width="312" height="312" viewBox="0 0 56 56"
          className={`${playing ? 'vinyl-spinning ' : ''}h-[clamp(140px,44vw,170px)] w-[clamp(140px,44vw,170px)] shrink-0 md:h-[312px] md:w-[312px]`}
          style={{ display: 'block', filter: 'drop-shadow(0 2px 12px rgba(0,0,0,0.22))' }}
        >
          {/* Outer disc */}
          <circle cx="28" cy="28" r="27" fill="#111" />
          {/* Grooves */}
          <circle cx="28" cy="28" r="24" fill="none" stroke="#2a2a2a" strokeWidth="1.2" />
          <circle cx="28" cy="28" r="21" fill="none" stroke="#222" strokeWidth="0.8" />
          <circle cx="28" cy="28" r="18" fill="none" stroke="#222" strokeWidth="0.6" />
          <circle cx="28" cy="28" r="15" fill="none" stroke="#1e1e1e" strokeWidth="0.6" />
          {/* Center label */}
          <circle cx="28" cy="28" r="11" fill="#1a1a1a" />
          <circle cx="28" cy="28" r="9" fill="hsl(66 100% 50%)" />
          <circle cx="28" cy="28" r="2.2" fill="#111" />
        </svg>
      </div>

      {/* Sound wave bars */}
      {playing && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '22px' }}>
          <div className="sound-bar" />
          <div className="sound-bar" />
          <div className="sound-bar" />
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState<ActiveSection>(null);
  const { t, lang, toggleLang } = useLang();
  const returnHome = () => setActive(null);
  const navigateSection = (section: ActiveSection) => setActive(section);

  useEffect(() => {
    const pageTitle = active === 'about' ? t('nav_about_label')
      : active === 'writing' ? t('nav_brand_label')
      : active === 'builds' ? t('nav_ai_label')
      : active === 'creative' || active === 'work' ? t('nav_creative_label')
      : '';
    document.title = pageTitle ? `${pageTitle} | Scarlet Zhan` : 'Scarlet Zhan Portfolio';
    document.documentElement.lang = lang;
  }, [active, lang, t]);

  return (
    <div className="fixed inset-0 selection:bg-primary selection:text-black overflow-hidden">
      <CustomCursor />
      {active === null && (
        <button
          onClick={toggleLang}
          className="fixed top-5 left-5 z-[9990] font-mono text-sm font-bold tracking-widest border-2 border-primary text-primary hover:bg-primary hover:text-black px-4 py-2 bg-black/90 backdrop-blur-sm transition-colors shadow-[0_0_16px_rgba(212,255,0,0.35)]"
        >
          {t('toggle')}
        </button>
      )}
      <AnimatePresence mode="wait">
        {active === null ? (
          <HomePage key="home" onEnter={setActive} />
        ) : active === 'creative' ? (
          <CreativeWorkSection key="creative" onBackHome={returnHome} onNavigate={navigateSection} />
        ) : (
          <SectionPage key={active} active={active} onNavigate={navigateSection} onBack={returnHome}>
            {active === 'about'   && <About />}
            {active === 'work'    && <Work />}
            {active === 'writing' && <Writing mode="automation" />}
            {active === 'builds' && <Writing mode="builds" />}
          </SectionPage>
        )}
      </AnimatePresence>
    </div>
  );
}
