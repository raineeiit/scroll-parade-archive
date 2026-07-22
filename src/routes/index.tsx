import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export const Route = createFileRoute("/")({
  component: Index,
});

const LEFT_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154433_532a85d3-dabf-4265-b8bd-19ac6af31842.mp4";
const RIGHT_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154401_a664f076-b971-4557-8728-40ef9ea4c49b.mp4";

const IMAGES = [
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_104530_521b2f85-c0f3-4d0e-9704-b578315b4cb9.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103711_76ccdb8b-5043-4f47-9c54-4379713393ea.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103728_394f6a1b-85e2-4386-a4f6-408472a0a5b7.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103739_86743e0e-16a7-4bee-bf38-dd67985344dc.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103748_b2215dc8-a3a7-470d-b19a-5b87fa7d0c37.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103758_e919ce72-5c9d-4b87-9be6-d7647b34825c.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103808_013583d0-3386-4547-9832-37c7d8edb3ac.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103937_a0c49d0a-33eb-4ead-aea6-c1baf241acbc.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103956_d18ed8fd-7b6f-4b86-91f9-20010fe38670.png&w=1920&q=85",
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_104034_ba5a9963-87ff-4008-a545-6bd686c088b5.png&w=1920&q=85",
];

const SYMBOLS = ["8", "$", "^^", "%", "/"];

function buildLayout(count: number, cols: number): number[] {
  const cells: number[] = [];
  let idx = 0;
  let r = 0;
  while (idx < count) {
    const row: number[] = new Array(cols).fill(-1);
    const a = (r * 2 + (r % 2)) % cols;
    row[a] = idx++;
    if (idx < count && r % 3 === 0) {
      let b = (a + 2) % cols;
      if (b === a) b = (a + 1) % cols;
      row[b] = idx++;
    }
    cells.push(...row);
    r++;
  }
  return cells;
}

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

function Index() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const symbolRef = useRef<HTMLSpanElement>(null);
  const activeSideRef = useRef<"left" | "right">("right");
  const [cols, setCols] = useState(4);
  const [videosReady, setVideosReady] = useState(0);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCols(w < 640 ? 2 : w < 1024 ? 3 : 4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const layout = buildLayout(IMAGES.length, cols);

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

  // Video scrubbing / autoplay
  useEffect(() => {
    const left = leftVideoRef.current;
    const right = rightVideoRef.current;
    if (!left || !right) return;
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

    // Desktop scrubbing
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
        // left of center → RIGHT video
        activeSideRef.current = "right";
        left.style.display = "none";
        right.style.display = "block";
        const range = center - dead;
        const dist = -dx - dead;
        const p = Math.min(1, Math.max(0, dist / range));
        if (right.duration && !right.seeking) {
          right.currentTime = p * right.duration;
        }
      } else {
        activeSideRef.current = "left";
        right.style.display = "none";
        left.style.display = "block";
        const range = center - dead;
        const dist = dx - dead;
        const p = Math.min(1, Math.max(0, dist / range));
        if (left.duration && !left.seeking) {
          left.currentTime = p * left.duration;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [videosReady]);

  // Scroll RAF loop
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const panel = panelRef.current!;
      const wrap = wrapRef.current!;
      const spacer = spacerRef.current!;
      const canvas = canvasRef.current!;
      const overlay = overlayRef.current!;
      const info = infoRef.current!;
      const buy = buyRef.current!;
      const footer = footerRef.current!;

      const setSpacer = () => {
        const vh = window.innerHeight;
        const maxScroll = Math.max(0, wrap.scrollHeight - vh);
        spacer.style.height = `${vh + maxScroll + 2 * vh}px`;
        return { vh, maxScroll };
      };
      let { vh, maxScroll } = setSpacer();

      const onResize = () => {
        const r = setSpacer();
        vh = r.vh;
        maxScroll = r.maxScroll;
      };
      window.addEventListener("resize", onResize);

      // Panel slide via ScrollTrigger
      const st = ScrollTrigger.create({
        trigger: spacer,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        scrub: true,
        onUpdate: (self) => {
          panel.style.transform = `translateY(${(1 - self.progress) * 100}vh)`;
        },
      });

      const cards = Array.from(wrap.querySelectorAll<HTMLElement>(".bp-card"));
      let lastSymbol = 0;
      let raf = 0;

      const loop = () => {
        const scrollY = window.scrollY;
        const isMobile = window.innerWidth < 640;
        let panelOffset = 0;
        if (scrollY <= vh) {
          panelOffset = vh - scrollY;
          wrap.style.transform = "translateY(0)";
        } else {
          panelOffset = 0;
          const wrapY = Math.min(scrollY - vh, maxScroll);
          wrap.style.transform = `translateY(${-wrapY}px)`;
        }

        cards.forEach((c) => {
          const rect = c.getBoundingClientRect();
          const top = rect.top + panelOffset;
          const bottom = rect.bottom + panelOffset;
          if (bottom <= 0 || top >= vh) {
            c.style.transform = "scale(0)";
            return;
          }
          const enter = Math.min(1, (vh - top) / (vh * 0.6));
          const exit = Math.min(1, bottom / (vh * 0.4));
          const s = Math.max(0, Math.min(enter, exit));
          c.style.transform = `scale(${s})`;
        });

        // Videos visibility
        if (canvas) {
          canvas.style.visibility = scrollY > vh ? "hidden" : "visible";
        }

        // Outro
        const outroStart = vh + maxScroll;
        const outroOffset = isMobile ? 132 : 166;
        if (scrollY > outroStart) {
          const p = Math.min(1, (scrollY - outroStart) / (vh - 100));
          overlay.style.opacity = String(p);
          info.style.transform = `translateY(${-p * outroOffset}px)`;
          buy.style.transform = `scale(${p})`;
          footer.style.opacity = String(p);
        } else {
          overlay.style.opacity = "0";
          info.style.transform = "translateY(0)";
          buy.style.transform = "scale(0)";
          footer.style.opacity = "0";
        }

        // Symbol randomize throttled
        const now = performance.now();
        if (now - lastSymbol > 80 && symbolRef.current) {
          lastSymbol = now;
          symbolRef.current.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        }

        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        st.kill();
      };
    },
    { scope: spacerRef }
  );

  const onVideoReady = () => setVideosReady((v) => v + 1);

  return (
    <div
      id="scroll-spacer"
      ref={spacerRef}
      className="font-inter-tight relative select-none bg-white lg:cursor-none"
      style={{ height: "500vh" }}
    >
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-50 hidden lg:block"
        style={{ mixBlendMode: "exclusion", transform: "translate(-50%,-50%)", left: 0, top: 0 }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22.75" stroke="white" strokeWidth="2.5" />
          <path
            d="M18 16 L30 16 L30 32 L18 32 Z M24 16 L24 32 M18 24 L30 24"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0 }}
        className="pointer-events-none fixed z-20"
        style={{
          mixBlendMode: "exclusion",
          top: 16,
          left: 16,
        }}
      >
        <svg
          viewBox="0 0 355 110"
          className="w-[124px] sm:w-[266px] lg:w-[355px]"
          fill="white"
        >
          <text
            x="0"
            y="80"
            fontFamily="Inter Tight, sans-serif"
            fontWeight="500"
            fontSize="90"
            letterSpacing="-4"
            fill="white"
          >
            prmpt
          </text>
          <circle cx="335" cy="20" r="12" stroke="white" strokeWidth="2" fill="none" />
          <text
            x="335"
            y="25"
            textAnchor="middle"
            fontFamily="Inter Tight"
            fontSize="14"
            fill="white"
          >
            R
          </text>
        </svg>
      </motion.div>

      {/* Caption */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.3 }}
        className="pointer-events-none fixed z-20 text-white"
        style={{
          mixBlendMode: "exclusion",
          left: window !== undefined ? undefined : 16,
          fontSize: 12,
          lineHeight: "140%",
          letterSpacing: "-0.04em",
          fontWeight: 500,
        }}
      >
        <div
          className="left-4 lg:left-8"
          style={{
            position: "fixed",
            top: 118,
            width: "calc(100vw - 32px)",
            maxWidth: 692,
          }}
        >
          <div className="lg:!top-[244px] sm:!top-[180px]">
            When switching between videos near the center, do not reset currentTime to 0 abruptly.
            Add a small dead zone: if cursor is within +/-50px of center, keep both videos at
            currentTime = 0 and show whichever was last active.
          </div>
        </div>
      </motion.div>

      {/* Header nav */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.15 }}
        className="pointer-events-none fixed z-20 flex items-center justify-between text-white"
        style={{
          mixBlendMode: "exclusion",
          top: 16,
          right: 16,
          height: 30,
        }}
      >
        <span
          className="mr-6 hidden lg:inline"
          style={{ fontSize: 15, fontWeight: 500, textTransform: "uppercase" }}
        >
          ABOUT
        </span>
        <div className="flex items-center gap-5 lg:gap-[50px]">
          <svg
            viewBox="0 0 40 40"
            className="h-6 w-6 lg:h-[30px] lg:w-[30px]"
            fill="none"
          >
            <path d="M0 14H40" stroke="white" strokeWidth="2.5" />
            <path d="M0 26H40" stroke="white" strokeWidth="2.5" />
          </svg>
          <span
            className="text-[13px] lg:text-[15px]"
            style={{ fontWeight: 500, textTransform: "uppercase" }}
          >
            [ CART ]
          </span>
        </div>
      </motion.div>

      {/* Video canvas */}
      <div
        id="main-canvas"
        ref={canvasRef}
        className="pointer-events-none fixed left-0 z-0 overflow-hidden"
        style={{
          top: window !== undefined ? undefined : 0,
          opacity: videosReady >= 2 ? 1 : 0,
          transition: "opacity 0.3s ease",
          inset: 0,
        }}
      >
        <video
          ref={leftVideoRef}
          src={LEFT_VIDEO}
          muted
          playsInline
          preload="auto"
          onLoadedData={onVideoReady}
          className="absolute inset-0 h-full w-full"
          style={{ objectFit: "cover", display: "none" }}
        />
        <video
          ref={rightVideoRef}
          src={RIGHT_VIDEO}
          muted
          playsInline
          preload="auto"
          onLoadedData={onVideoReady}
          className="absolute inset-0 h-full w-full"
          style={{ objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Product info */}
      <motion.div
        id="outro-info"
        ref={infoRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease, delay: 0.45 }}
        data-outro-offset={166}
        className="pointer-events-none fixed z-20 flex flex-col items-center text-white lg:left-auto"
        style={{
          mixBlendMode: "exclusion",
          left: 0,
          right: 0,
          bottom: 48,
        }}
      >
        <div className="lg:!right-8 lg:!bottom-[80px] lg:!left-auto lg:!w-[330px] w-full lg:!fixed">
          <div className="mx-auto flex flex-col items-start lg:w-full" style={{ width: 252, marginBottom: 12 }}>
            <div className="relative mb-2 flex items-center justify-center" style={{ width: 20, height: 20 }}>
              <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full">
                <circle cx="20" cy="20" r="18.75" stroke="white" strokeWidth="2" fill="none" />
              </svg>
              <span
                ref={symbolRef}
                id="circle-symbol"
                className="relative text-[10px] lg:text-[15px]"
                style={{ fontWeight: 500, letterSpacing: "-0.04em", textTransform: "uppercase" }}
              >
                8
              </span>
            </div>
            <div
              className="w-full text-center text-[20px] lg:text-[30px]"
              style={{ fontWeight: 500, lineHeight: "100%", letterSpacing: "-0.04em", textTransform: "uppercase" }}
            >
              ARCHIVE COLLECTION
              <br />
              "PROMPT"
            </div>
          </div>
          <div
            className="w-full text-center text-[60px] lg:text-[80px]"
            style={{ fontWeight: 500, lineHeight: "100%", letterSpacing: "-0.04em" }}
          >
            $97,33
          </div>
        </div>
      </motion.div>

      {/* View button */}
      <div
        id="outro-buy"
        ref={buyRef}
        className="pointer-events-none fixed z-20 flex items-center justify-center"
        style={{
          mixBlendMode: "exclusion",
          background: "#fff",
          borderRadius: 1335,
          transformOrigin: "right bottom",
          transform: "scale(0)",
          left: 16,
          right: 16,
          bottom: 60,
          height: 100,
        }}
      >
        <span
          className="text-[72px] lg:text-[110px]"
          style={{ fontWeight: 500, letterSpacing: "-0.04em", color: "#fff", mixBlendMode: "exclusion" }}
        >
          view
        </span>
      </div>

      {/* White overlay */}
      <div
        id="outro-overlay"
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-[12]"
        style={{ background: "#fff", opacity: 0 }}
      />

      {/* Footer */}
      <div
        id="outro-footer"
        ref={footerRef}
        className="pointer-events-none fixed flex items-center gap-8 text-white lg:gap-20"
        style={{
          mixBlendMode: "exclusion",
          left: 16,
          right: 16,
          bottom: 24,
          opacity: 0,
          fontWeight: 500,
          fontSize: 11,
          letterSpacing: "-0.02em",
          textTransform: "uppercase",
          zIndex: 20,
          justifyContent: "space-between",
        }}
      >
        <span>PRMPT (R) 2026</span>
        <span>PRIVACY POLICY</span>
      </div>

      {/* Black panel with gallery */}
      <div
        ref={panelRef}
        className="fixed inset-0 z-10 bg-black"
        style={{ transform: "translateY(100vh)" }}
      >
        <div
          ref={wrapRef}
          className="w-full"
          style={{ paddingTop: "min(400px, 40vh)" }}
        >
          <div
            className="grid gap-2 px-2"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {layout.map((idx, i) => {
              const col = i % cols;
              const isLeft = col < cols / 2;
              if (idx === -1) {
                return <div key={i} style={{ aspectRatio: "2 / 3" }} />;
              }
              return (
                <div
                  key={i}
                  className="bp-card overflow-hidden"
                  style={{
                    aspectRatio: "2 / 3",
                    transform: "scale(0)",
                    transformOrigin: isLeft ? "right bottom" : "left bottom",
                  }}
                >
                  <img
                    src={IMAGES[idx]}
                    alt={`Archive ${idx + 1}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
