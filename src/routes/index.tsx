import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export const Route = createFileRoute("/")({
  component: Index,
});

const LEFT_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154433_532a85d3-dabf-4265-b8bd-19ac6af31842.mp4";
const RIGHT_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154401_a664f076-b971-4557-8728-40ef9ea4c49b.mp4";

const TREND_IMAGES = Array.from({ length: 9 }, (_, i) => `https://thejerk.in/images/${i + 1}.jpg`);

const FEATURES = [
  { n: "01", tag: "TREND FORECASTING · SMART ALERTS", title: "SPOT IT BEFORE IT HITS", body: "Forecast emerging movements and get alerted before they break.", img: "https://thejerk.in/images/2.jpg" },
  { n: "02", tag: "GLOBAL INSIGHTS · LIVE SIGNALS", title: "READ THE WORLD", body: "Track cultural signals and market shifts across 150+ countries.", img: "https://thejerk.in/images/5.jpg" },
  { n: "03", tag: "CONSUMER BEHAVIOR · CULTURAL DATA", title: "KNOW WHAT THEY WANT", body: "Understand audience behaviour before demand becomes obvious.", img: "https://thejerk.in/images/7.jpg" },
  { n: "04", tag: "AI ASSISTANT · INSTANT REPORTS", title: "ASK. ANALYZE. ACT.", body: "Turn millions of signals into answers, reports and decisions.", img: "https://thejerk.in/images/9.jpg" },
];

const STATS = [
  { label: "THE CROWD", head: "CULTURE DOESN'T WAIT.", body: "A global community reading shifts in fashion, behaviour and culture before they become obvious.", value: "100K+", sub: "GLOBAL USERS" },
  { label: "THE RANGE", head: "EVERYTHING CONNECTS.", body: "From fashion and beauty to technology, music and media — signals rarely exist in isolation.", value: "50+", sub: "INDUSTRIES COVERED" },
  { label: "THE SIGNAL", head: "NOISE BECOMES PATTERN.", body: "Millions of cultural signals are tracked and connected to find movement before it becomes mainstream.", value: "10M+", sub: "DATA POINTS" },
  { label: "THE WORLD", head: "TRENDS HAVE NO BORDERS.", body: "Local behaviour becomes global influence. We map emerging signals across markets worldwide.", value: "150+", sub: "COUNTRIES" },
];

const FAQS = [
  { q: "What is J.E.R.K?", a: "J.E.R.K is an AI-powered trend forecasting platform built for fashion professionals, brands, creators, and enthusiasts. We aggregate signals across social, search, retail, and editorial sources to surface emerging trends weeks before they peak." },
  { q: "How does trend forecasting work?", a: "Our AI models continuously monitor velocity signals from global sources across fashion, technology, food, culture, beauty, and entertainment. Each trend is ranked by a confidence score and growth curve." },
  { q: "Which industries do you cover?", a: "Fashion & Apparel, Technology, Food & Beverage, Interior & Design, Beauty & Wellness, and Music & Entertainment — with real-time data from 150+ countries." },
  { q: "Is there a free plan?", a: "Yes. The free plan lets you browse fashion updates, explore collections, and access basic trend signals — no credit card required." },
  { q: "Who is it for?", a: "Designers, brand managers, trend researchers, buyers, content creators, stylists, and anyone who wants to stay ahead of cultural and consumer shifts." },
  { q: "How is it different from other trend platforms?", a: "Unlike expensive annual reports, we deliver live, AI-driven signals updated daily across 150+ countries, combined with an AI stylist, editorials, and a personalised dashboard." },
];

function Index() {
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const activeSideRef = useRef<"left" | "right">("right");
  const [videosReady, setVideosReady] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Custom cursor
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Video scrubbing driven by cursor within hero section
  useEffect(() => {
    const left = leftVideoRef.current;
    const right = rightVideoRef.current;
    const hero = heroRef.current;
    if (!left || !right || !hero) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch) {
      if (reduced) return;
      left.style.display = "block";
      right.style.display = "none";
      const playLeft = () => {
        right.style.display = "none";
        left.style.display = "block";
        left.currentTime = 0;
        left.play().catch(() => {});
      };
      const playRight = () => {
        left.style.display = "none";
        right.style.display = "block";
        right.currentTime = 0;
        right.play().catch(() => {});
      };
      left.addEventListener("ended", playRight);
      right.addEventListener("ended", playLeft);
      playLeft();
      return () => {
        left.removeEventListener("ended", playRight);
        right.removeEventListener("ended", playLeft);
      };
    }

    let raf = 0;
    let mouseX = window.innerWidth / 2;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      const w = window.innerWidth;
      const center = w / 2;
      const dead = Math.max(30, w * 0.05);
      const dx = mouseX - center;
      if (Math.abs(dx) < dead) {
        const active = activeSideRef.current === "left" ? left : right;
        if (!active.seeking) active.currentTime = 0;
      } else if (dx < 0) {
        activeSideRef.current = "right";
        left.style.display = "none";
        right.style.display = "block";
        const range = center - dead;
        const dist = -dx - dead;
        const p = Math.min(1, Math.max(0, dist / range));
        if (right.duration && !right.seeking) right.currentTime = p * right.duration;
      } else {
        activeSideRef.current = "left";
        right.style.display = "none";
        left.style.display = "block";
        const range = center - dead;
        const dist = dx - dead;
        const p = Math.min(1, Math.max(0, dist / range));
        if (left.duration && !left.seeking) left.currentTime = p * left.duration;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [videosReady]);

  const onVideoReady = () => setVideosReady((v) => v + 1);

  return (
    <div className="min-h-screen bg-[#f5f3ee] font-sans text-black lg:cursor-none selection:bg-black selection:text-[#f5f3ee]">
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-[60] hidden lg:block"
        style={{ mixBlendMode: "difference", transform: "translate(-50%,-50%)", left: 0, top: 0 }}
      >
        <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22" stroke="white" strokeWidth="2" />
          <circle cx="24" cy="24" r="3" fill="white" />
        </svg>
      </div>

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-black/10 bg-[#f5f3ee]/90 px-6 py-4 backdrop-blur lg:px-10">
        <a href="#top" className="text-[15px] font-black tracking-[0.15em]">J.E.R.K</a>
        <nav className="hidden items-center gap-8 text-[12px] font-semibold tracking-[0.15em] md:flex">
          <a href="#discover" className="hover:opacity-60">DISCOVER ▾</a>
          <a href="#trends" className="hover:opacity-60">TRENDS</a>
          <a href="#editorial" className="hover:opacity-60">EDITORIAL</a>
          <a href="#fashion-ai" className="hover:opacity-60">FASHION AI ▾</a>
          <a href="#pricing" className="hover:opacity-60">PRICING</a>
          <a href="#login" className="hover:opacity-60">LOG IN</a>
        </nav>
        <a
          href="#get-started"
          className="rounded-sm bg-[#3d2b6b] px-4 py-2 text-[12px] font-bold tracking-[0.15em] text-white transition-colors hover:bg-[#2b1e4e]"
        >
          GET STARTED ↗
        </a>
      </header>

      {/* Hero */}
      <section id="top" ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24">
        {/* Video backdrop (cursor-driven) */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{ opacity: videosReady >= 2 ? 0.55 : 0, transition: "opacity .6s ease" }}
        >
          <video
            ref={leftVideoRef}
            src={LEFT_VIDEO}
            muted
            playsInline
            preload="auto"
            onLoadedData={onVideoReady}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ display: "none" }}
          />
          <video
            ref={rightVideoRef}
            src={RIGHT_VIDEO}
            muted
            playsInline
            preload="auto"
            onLoadedData={onVideoReady}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ display: "block" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f5f3ee]/40 via-[#f5f3ee]/10 to-[#f5f3ee]" />
        </div>

        <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
          <div className="mb-8 flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-black/60">
            <span className="h-px w-8 bg-black/40" />
            UPDATED WEEKLY · CULTURE FORECAST
            <span className="h-px w-8 bg-black/40" />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-black leading-[0.85] tracking-tight"
            style={{ fontSize: "clamp(80px, 18vw, 320px)" }}
          >
            J.E.R.K
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 italic text-black/80"
            style={{ fontSize: "clamp(20px, 2.5vw, 34px)", fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            read the room, read the future.
          </motion.p>
          <div className="mt-16 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-black/60">
            SCROLL TO ENTER ↘
          </div>
        </div>
      </section>

      {/* Trend Wall */}
      <section id="trends" className="border-t border-black/10 px-6 py-24 lg:px-10">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.2em] text-black/60">UPDATED WEEKLY / CULTURE FORECAST</div>
            <h2 className="mt-4 font-black leading-[0.9] tracking-tight" style={{ fontSize: "clamp(48px, 8vw, 140px)" }}>
              THE TREND<br />WALL
            </h2>
          </div>
          <div className="hidden max-w-xs text-right text-sm leading-snug text-black/70 md:block">
            Tracking signals across fashion, culture and behaviour.
            <div className="mt-4 text-[11px] font-semibold tracking-[0.2em]">SCROLL TO EXPLORE ↘</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {TREND_IMAGES.map((src, i) => (
            <div key={i} className="group relative overflow-hidden bg-black/5" style={{ aspectRatio: "3/4" }}>
              <img src={src} alt={`Trend ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute left-2 top-2 rounded-sm bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">0{i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section id="discover" className="border-t border-black/10 bg-black text-[#f5f3ee]">
        {STATS.map((s, i) => (
          <div key={s.label} className={`grid gap-8 border-b border-white/10 px-6 py-20 md:grid-cols-12 lg:px-10 ${i === STATS.length - 1 ? "border-b-0" : ""}`}>
            <div className="text-[11px] font-semibold tracking-[0.2em] text-white/60 md:col-span-2">{s.label}</div>
            <div className="md:col-span-6">
              <h3 className="font-black leading-[0.95] tracking-tight" style={{ fontSize: "clamp(36px, 5vw, 72px)" }}>{s.head}</h3>
              <p className="mt-4 max-w-md text-sm text-white/70">{s.body}</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <div className="font-black leading-none" style={{ fontSize: "clamp(56px, 8vw, 120px)" }}>{s.value}</div>
              <div className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/60">{s.sub}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section id="fashion-ai" className="border-t border-black/10 px-6 py-24 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <div className="text-[11px] font-semibold tracking-[0.2em] text-black/60">WHAT WE BUILD</div>
          <h2 className="mt-4 font-black leading-[0.9] tracking-tight" style={{ fontSize: "clamp(40px, 6vw, 96px)" }}>
            Tools that read culture in real time.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {FEATURES.map((f) => (
            <article key={f.n} className="group border border-black/10 bg-white/40 p-6 transition-colors hover:bg-white">
              <div className="mb-4 overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.2em] text-black/60">
                <span>{f.n}</span>
                <span>{f.tag}</span>
              </div>
              <h3 className="mt-3 text-2xl font-black tracking-tight lg:text-3xl">{f.title}</h3>
              <p className="mt-2 text-sm text-black/70">{f.body}</p>
              <a href="#" className="mt-4 inline-block text-[12px] font-bold tracking-[0.2em] underline underline-offset-4">EXPLORE ↗</a>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section id="editorial" className="border-t border-black/10 px-6 py-24 lg:px-10">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.2em] text-black/60">J.E.R.K EDITORIAL</div>
            <h2 className="mt-4 font-black leading-[0.9] tracking-tight" style={{ fontSize: "clamp(40px, 6vw, 96px)" }}>
              CULTURE IN<br />MOTION.
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-black/70 md:block">
            Signals, stories and films tracking what is moving culture forward.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { tag: "FASHION", title: "For Anne Hathaway, the Devil's in the Details", meta: "LIVE SIGNAL ↗", img: "https://thejerk.in/images/1.jpg" },
            { tag: "TREND REPORT", title: "Top Fashion Trends That Will Explode This Month", meta: "5 min read ↗", img: "https://thejerk.in/images/3.jpg" },
            { tag: "FILM", title: "How to Make Your Outfits Better", meta: "WATCH FILM ↗", img: "https://thejerk.in/images/6.jpg" },
          ].map((e) => (
            <article key={e.title} className="group">
              <div className="overflow-hidden bg-black/5" style={{ aspectRatio: "4/5" }}>
                <img src={e.img} alt={e.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-4 text-[11px] font-semibold tracking-[0.2em] text-black/60">{e.tag}</div>
              <h3 className="mt-2 text-xl font-black leading-tight">{e.title}</h3>
              <div className="mt-3 text-[12px] font-bold tracking-[0.2em]">{e.meta}</div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-black/10 px-6 py-24 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-black leading-[0.9] tracking-tight" style={{ fontSize: "clamp(40px, 5vw, 72px)" }}>
              Frequently Asked Questions
            </h2>
            <p className="mt-4 max-w-sm text-sm text-black/70">
              Everything you need to know about J.E.R.K, our data, and how we forecast what comes next.
            </p>
          </div>
          <div className="md:col-span-8">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="border-b border-black/10">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-black/50">0{i + 1}</span>
                      <span className="text-lg font-bold md:text-xl">{f.q}</span>
                    </span>
                    <span className="text-2xl">{open ? "−" : "+"}</span>
                  </button>
                  {open && <p className="pb-6 pl-10 pr-6 text-sm text-black/70">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="border-t border-black/10 bg-[#3d2b6b] px-6 py-32 text-center text-white lg:px-10">
        <div className="text-[11px] font-semibold tracking-[0.2em] text-white/60">WEEKLY SIGNAL</div>
        <h2 className="mx-auto mt-4 max-w-4xl font-black leading-[0.9] tracking-tight" style={{ fontSize: "clamp(40px, 7vw, 110px)" }}>
          One sharp fashion and culture update, delivered every week.
        </h2>
        <form className="mx-auto mt-10 flex max-w-md items-center gap-2 border-b border-white/40 pb-2" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full bg-transparent text-white placeholder:text-white/40 focus:outline-none"
          />
          <button className="text-[12px] font-bold tracking-[0.2em]">SUBSCRIBE ↗</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-black px-6 py-12 text-[#f5f3ee] lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-3xl font-black tracking-tight">J.E.R.K</div>
            <div className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/50">EST. 2026 · CULTURE FORECAST</div>
          </div>
          <div className="flex flex-wrap gap-6 text-[12px] font-semibold tracking-[0.2em]">
            <a href="#trends" className="hover:opacity-70">TRENDS</a>
            <a href="#editorial" className="hover:opacity-70">EDITORIAL</a>
            <a href="#fashion-ai" className="hover:opacity-70">FASHION AI</a>
            <a href="#pricing" className="hover:opacity-70">PRICING</a>
            <a href="#" className="hover:opacity-70">PRIVACY</a>
          </div>
        </div>
        <div className="mt-10 text-[11px] tracking-[0.2em] text-white/40">© {new Date().getFullYear()} J.E.R.K — READ THE ROOM, READ THE FUTURE.</div>
      </footer>
    </div>
  );
}
