"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, ArrowDown, Building2, Home, Ruler } from "lucide-react";

export default function HeroCinematic() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const distantLeftRef = useRef<HTMLDivElement>(null);
  const distantRightRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const plazaRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const logoRingRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const particles = Array.from({ length: 72 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.18 - Math.random() * 0.55,
      a: 0.08 + Math.random() * 0.42,
      tw: Math.random() * Math.PI * 2,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.tw += 0.015;
        const alpha = p.a * (0.72 + Math.sin(p.tw) * 0.28);
        if (p.y < -4 || p.x < -10 || p.x > window.innerWidth + 10) {
          p.x = Math.random() * window.innerWidth;
          p.y = window.innerHeight + 8;
        }
        ctx.fillStyle = `rgba(201,169,106,${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mouse parallax (desktop)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      if (leftRef.current)
        gsap.to(leftRef.current, { x: x * -14, y: y * -6, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      if (centerRef.current)
        gsap.to(centerRef.current, { x: x * -6, y: y * -4, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      if (rightRef.current)
        gsap.to(rightRef.current, { x: x * -18, y: y * -8, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      if (bigTextRef.current)
        gsap.to(bigTextRef.current, { x: x * 18, duration: 1, ease: "power2.out", overwrite: "auto" });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Scroll-driven cinematic timeline
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.95,
        },
      });

      // --- SKY: dusk -> golden dawn, subtle brightness ---
      tl.fromTo(skyRef.current, { opacity: 1 }, { opacity: 1, ease: "none" }, 0);
      // Distant skyline drifts
      tl.fromTo(distantLeftRef.current, { xPercent: -8, opacity: 0.45 }, { xPercent: 0, opacity: 0.62, ease: "none" }, 0);
      tl.fromTo(distantRightRef.current, { xPercent: 8, opacity: 0.45 }, { xPercent: 0, opacity: 0.62, ease: "none" }, 0);

      // --- TOWERS: establish -> push-in -> street level ---
      tl.fromTo(leftRef.current, { yPercent: 18, scale: 0.88, opacity: 0.42 }, { yPercent: 0, scale: 1, opacity: 1, ease: "none" }, 0);
      tl.fromTo(centerRef.current, { yPercent: 12, scale: 0.86, opacity: 0.55 }, { yPercent: 0, scale: 1.08, opacity: 1, ease: "none" }, 0);
      tl.fromTo(rightRef.current, { yPercent: 20, scale: 0.88, opacity: 0.42 }, { yPercent: 0, scale: 1, opacity: 1, ease: "none" }, 0);

      // Plaza rises
      tl.fromTo(plazaRef.current, { yPercent: 38, opacity: 0.72 }, { yPercent: 0, opacity: 1, ease: "none" }, 0.08);

      // Big type behind
      tl.fromTo(bigTextRef.current, { scale: 1, opacity: 0.06 }, { scale: 1.22, opacity: 0, ease: "none" }, 0);

      // Fog: thick at start, clears mid
      tl.fromTo(fogRef.current, { opacity: 0.62 }, { opacity: 0.08, ease: "none" }, 0.18);

      // Headline rides out early
      tl.to(headlineRef.current, { yPercent: -42, opacity: 0, ease: "none" }, 0.02);
      tl.to(statsRef.current, { yPercent: 36, opacity: 0, ease: "none" }, 0.1);

      // Camera dolly — towers scale up and converge, video blurs
      tl.to(leftRef.current, { xPercent: 6, scale: 1.06, ease: "none" }, 0.42);
      tl.to(centerRef.current, { scale: 1.42, yPercent: -6, ease: "none" }, 0.42);
      tl.to(rightRef.current, { xPercent: -6, scale: 1.06, ease: "none" }, 0.42);
      // Logo ring + logo appear as culmination — then HOLD
      tl.fromTo(logoRingRef.current, { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, ease: "none" }, 0.52);
      tl.fromTo(logoRef.current, { scale: 0.88, opacity: 0, yPercent: 6 }, { scale: 1, opacity: 1, yPercent: 0, ease: "none" }, 0.56);
      // Hold logo fully visible and stable — deliberate pause (~1 sec of scroll)
      tl.to(logoRef.current, { opacity: 1, yPercent: 0, scale: 1, ease: "none", duration: 0.32 }, 0.62);
      tl.to(logoRingRef.current, { opacity: 1, scale: 1, ease: "none", duration: 0.32 }, 0.62);

      // Final — everything outside fades only after hold, only when user scrolls further
      tl.to([leftRef.current, rightRef.current, distantLeftRef.current, distantRightRef.current], { opacity: 0.08, ease: "none" }, 0.90);
      tl.to(centerRef.current, { opacity: 0.1, scale: 1.55, ease: "none" }, 0.90);
      tl.to(logoRef.current, { opacity: 0, yPercent: -4, ease: "none" }, 0.96);
      tl.to(logoRingRef.current, { opacity: 0, ease: "none" }, 0.96);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative h-[300vh] bg-[#06070a]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* SKY — premium twilight gradient, edge to edge */}
        <div
          ref={skyRef}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 0%, #2b3a57 0%, #141a26 36%, #0a0e14 68%, #06070a 100%)",
          }}
        />

        {/* Light rays / bloom */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(201,169,106,0.16) 0%, transparent 46%), radial-gradient(68% 62% at 62% 18%, rgba(255,198,110,0.22), transparent 60%)",
          }}
        />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-[#c9a96a]/10 blur-[64px]" />

        {/* Grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Huge type behind */}
        <div
          ref={bigTextRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <div className="select-none whitespace-nowrap text-[22vw] font-black leading-none tracking-[-0.08em] text-[#f8f3e7]/5">
            PARADISE
          </div>
        </div>

        {/* Distant skyline — fills sides, depth */}
        <div ref={distantLeftRef} className="pointer-events-none absolute bottom-[32%] left-0 hidden w-[44%] opacity-50 md:block">
          <div className="h-28 w-full rounded-r-[28px] bg-gradient-to-r from-[#1b2230]/0 via-[#1b2230]/80 to-[#1b2230]/0 blur-[1.2px]" />
          <div className="mt-2 flex gap-[6px] opacity-60">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-10 w-8 rounded-t-sm bg-[#202a3a]/80" style={{ height: `${24 + (i % 3) * 10}px` }} />
            ))}
          </div>
        </div>
        <div ref={distantRightRef} className="pointer-events-none absolute bottom-[32%] right-0 hidden w-[42%] opacity-50 md:block">
          <div className="h-24 w-full rounded-l-[28px] bg-gradient-to-l from-[#1b2230]/0 via-[#1b2230]/80 to-[#1b2230]/0 blur-[1.2px]" />
          <div className="mt-2 flex justify-end gap-[6px] opacity-60">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-10 w-8 rounded-t-sm bg-[#202a3a]/80" style={{ height: `${20 + (i % 3) * 12}px` }} />
            ))}
          </div>
        </div>

        {/* Particles */}
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />

        {/* Main towers — edge to edge, overlapping, dimensional */}
        <div className="absolute inset-0 flex items-end justify-center gap-[2vw] px-[1.5vw] pb-[8vh] md:gap-[1.6vw] md:px-[1.2vw] md:pb-[6vh]">
          <div
            ref={leftRef}
            className="relative w-[32vw] max-w-[420px] shrink-0 overflow-hidden rounded-[18px] shadow-[0_28px_80px_rgba(0,0,0,0.62)] ring-1 ring-white/10 will-change-transform md:w-[30vw] md:rounded-[22px]"
            style={{ aspectRatio: "0.78" }}
          >
            <img
              src="/assets/images/ashtavinayak_atlantic/ashtavinayak_atlantic_profile_p20.webp"
              alt="Ashtavinayak Atlantic towers"
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070a]/70 via-[#06070a]/10 to-transparent" />
            <div className="absolute bottom-3 left-3 rounded-full bg-white/14 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/90 backdrop-blur">
              Atlantic • 6 Towers • G+26
            </div>
          </div>

          <div
            ref={centerRef}
            className="relative w-[40vw] max-w-[520px] -mb-6 shrink-0 overflow-hidden rounded-[18px] shadow-[0_32px_100px_rgba(0,0,0,0.68)] ring-1 ring-[#c9a96a]/25 will-change-transform md:w-[36vw] md:rounded-[24px]"
            style={{ aspectRatio: "0.78" }}
          >
            <img
              src="/assets/images/hero/diamond_p6.webp"
              alt="Diamond Empire landmark tower"
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070a]/72 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.08)_42%,transparent_54%)] opacity-50" />
            <div className="absolute bottom-3 left-3 rounded-full bg-[#c9a96a] px-3 py-1.5 text-xs font-bold text-[#0a0e14]">G+18 • 550 Flats • 4 Towers</div>
          </div>

          <div
            ref={rightRef}
            className="relative w-[30vw] max-w-[400px] shrink-0 overflow-hidden rounded-[18px] shadow-[0_28px_80px_rgba(0,0,0,0.62)] ring-1 ring-white/10 will-change-transform md:w-[28vw] md:rounded-[22px]"
            style={{ aspectRatio: "0.78" }}
          >
            <img
              src="/assets/images/amrapali/amrapali_p01.webp"
              alt="Amrapali Kharghar facade"
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070a]/70 via-[#06070a]/10 to-transparent" />
            <div className="absolute bottom-3 left-3 rounded-full bg-white/14 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/90 backdrop-blur">
              Amrapali • Kharghar
            </div>
          </div>
        </div>

        {/* Foreground plaza — anchors depth, fills bottom edge */}
        <div
          ref={plazaRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[30vh] md:h-[34vh]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/92 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#c9a96a]/30 to-transparent" />
          <div className="absolute bottom-0 left-1/2 flex w-[92%] max-w-6xl -translate-x-1/2 items-center justify-between gap-2 py-4 text-[10px] uppercase tracking-[0.22em] text-[#c9a96a]/80 max-md:hidden">
            <span>Kharghar</span>
            <span className="h-px flex-1 bg-[#c9a96a]/15" />
            <span>Taloja</span>
            <span className="h-px flex-1 bg-[#c9a96a]/15" />
            <span>Ulwe</span>
            <span className="h-px flex-1 bg-[#c9a96a]/15" />
            <span>Panvel</span>
            <span className="h-px flex-1 bg-[#c9a96a]/15" />
            <span>Bhiwandi</span>
          </div>
        </div>

        {/* Fog */}
        <div
          ref={fogRef}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(100% 55% at 50% 100%, rgba(220,210,185,0.18) 0%, transparent 62%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,transparent_62%,rgba(6,7,10,0.72)_100%)]" />

        {/* Headline — centered, rich */}
        <div
          ref={headlineRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9a96a]/25 bg-black/20 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#efe2c2] backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c9a96a]" />
            Since Navi Mumbai&apos;s first sunrise
          </div>
          <h1 className="mt-6 max-w-3xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-[#fcf8ef] drop-shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-[72px]">
            Homes built in light,
            <br />
            <span className="bg-gradient-to-r from-[#c9a96a] via-[#e8d3a0] to-[#c9a96a] bg-clip-text text-transparent">
              cities shaped by trust.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#d9d0b8] sm:text-[15px]">
            12 Lac+ sq. ft. of living spaces across a 75-project partnered network — from a single G+18
            landmark of 550 homes to entire corridors.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-[#f0e6cf] px-7 py-3.5 text-sm font-semibold text-[#0a0e14] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition hover:bg-white"
            >
              Enter the portfolio
            </a>
            <a
              href="https://wa.me/919594935445"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/8 px-7 py-3.5 text-sm font-semibold text-[#fcf8ef] backdrop-blur transition hover:bg-white/14"
            >
              <MessageCircle className="h-4 w-4" /> Private viewing
            </a>
          </div>
        </div>

        {/* Stats — dissolve early */}
        <div
          ref={statsRef}
          className="absolute bottom-[7vh] left-1/2 z-20 hidden w-[88vw] max-w-5xl -translate-x-1/2 grid-cols-3 gap-3 sm:grid"
        >
          {[
            { icon: Ruler, k: "12 Lac+", v: "Portfolio" },
            { icon: Home, k: "3,000+", v: "Homes delivered" },
            { icon: Building2, k: "16", v: "Towers across 75 projects" },
          ].map((s) => (
            <div
              key={s.k}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur"
            >
              <s.icon className="h-5 w-5 text-[#c9a96a]" />
              <div className="text-sm font-semibold text-[#fcf8ef]">{s.k}</div>
              <div className="text-xs text-[#d9d0b8]">{s.v}</div>
            </div>
          ))}
        </div>

        {/* LOGO CULMINATION — comes through the center tower / interior */}
        <div
          ref={logoRef}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center opacity-0"
        >
          <div
            ref={logoRingRef}
            className="relative flex h-[132px] w-[132px] items-center justify-center rounded-full bg-gradient-to-b from-[#f0e6cf] to-[#c9a96a] p-[1.5px] shadow-[0_20px_60px_rgba(0,0,0,0.55)] sm:h-[148px] sm:w-[148px]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#06070a] p-3">
              <img
                src="/assets/logo/mirage-paradise-logo.png"
                alt="Mirage Paradise logo"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="absolute -inset-3 -z-10 rounded-full bg-[#c9a96a]/15 blur-2xl" />
          </div>
          <div className="mt-5 text-center">
            <div className="text-3xl font-semibold tracking-[-0.02em] text-[#fcf8ef] sm:text-4xl">
              Mirage Paradise
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.42em] text-[#c9a96a]">Builders &amp; Developers</div>
            <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#c9a96a]/50 to-transparent" />
            <p className="mx-auto mt-4 max-w-md px-6 text-xs leading-relaxed text-[#d9d0b8]">
              Scroll to explore a 12 Lac sq. ft. portfolio — 75 partnered projects, 16 towers, one promise.
            </p>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#efe2c2]/70">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
