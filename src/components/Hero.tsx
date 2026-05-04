"use client";
import { useEffect, useRef } from "react";

const STATS = [
  { num: 3, suffix: "+", label: "Years Building" },
  { num: 20, suffix: "+", label: "Projects Shipped" },
  { num: 10, suffix: "+", label: "DApps Integrated" },
  { num: null, suffix: "∞", label: "Coffees Consumed" },
];

function animateNumber(el: HTMLElement, target: number, suffix: string) {
  let current = 0;
  const step = target / 40;
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.innerHTML = `${Math.round(current)}<span class="text-emerald-300">${suffix}</span>`;
    if (current >= target) clearInterval(interval);
  }, 30);
}

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statNumRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          STATS.forEach((s, i) => {
            if (s.num !== null && statNumRefs.current[i]) {
              animateNumber(statNumRefs.current[i]!, s.num, s.suffix);
            }
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen px-[5vw] pt-[120px] pb-20 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Grid background */}
      <div className="hero-grid-bg" />

      {/* Glow orbs */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(110,231,183,0.08)_0%,transparent_70%)] -top-[100px] -right-[100px] pointer-events-none animate-float" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.06)_0%,transparent_70%)] bottom-0 -left-[100px] pointer-events-none animate-float-slow" />

      <div className="relative z-10 max-w-[900px]">
        {/* Badge */}
        <div className="animate-fade-slide-up inline-flex items-center gap-2 px-[14px] py-[6px] bg-emerald-300/10 border border-emerald-300/25 rounded-full text-[12px] font-medium text-emerald-300 tracking-[0.05em] mb-8">
          <span className="badge-dot" />
          Available for freelance &amp; full-time
        </div>

        {/* Headline */}
        <h1 className="animate-fade-slide-up-1 text-[clamp(52px,8vw,100px)] font-extrabold leading-[0.95] tracking-[-3px] mb-3">
          Frontend
          <br />
          <span className="font-instrument italic font-normal text-outline block">
            Engineer.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-slide-up-2 text-[clamp(16px,2vw,20px)] text-zinc-500 max-w-[600px] mt-6 mb-12 font-normal leading-[1.7]">
          I build{" "}
          <strong className="text-zinc-100 font-semibold">pixel-perfect interfaces</strong> and{" "}
          <strong className="text-zinc-100 font-semibold">on-chain experiences</strong> — bridging
          Web2 speed with Web3 trust. Currently specialising in Next.js fintech apps and DeFi/dApp
          frontends.
        </p>

        {/* CTAs */}
        <div className="animate-fade-slide-up-3 flex gap-4 flex-wrap">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-8 py-[14px] bg-emerald-300 text-[#09090b] text-[14px] font-bold tracking-[0.02em] rounded-[10px] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(110,231,183,0.3)]"
          >
            View My Work →
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-[14px] bg-transparent text-zinc-100 text-[14px] font-medium border border-white/[0.13] rounded-[10px] no-underline transition-all duration-200 hover:bg-[#18181b] hover:border-zinc-500"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="animate-fade-slide-up-4 flex gap-12 flex-wrap mt-20 pt-10 border-t border-white/[0.07]"
        >
          {STATS.map((s, i) => (
            <div key={s.label}>
              <div
                ref={(el) => { statNumRefs.current[i] = el; }}
                className="text-[36px] font-extrabold text-zinc-100 tracking-[-1px] leading-none"
              >
                {s.num === null ? (
                  <>∞</>
                ) : (
                  <>
                    {s.num}
                    <span className="text-emerald-300">{s.suffix}</span>
                  </>
                )}
              </div>
              <div className="text-[12px] text-zinc-500 mt-1 uppercase tracking-[0.08em]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="animate-fade-slide-up-6 absolute bottom-10 right-[5vw] flex items-center gap-[10px] text-zinc-500 text-[12px] uppercase tracking-[0.1em]">
        <div className="scroll-line" />
        Scroll to explore
      </div>
    </section>
  );
}
