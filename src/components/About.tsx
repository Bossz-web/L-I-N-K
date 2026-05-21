"use client";
import SectionLabel from "./SectionLabel";
import Image from "next/image";

const TAGS = [
  "Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS",
  "Node.js", "REST APIs", "GraphQL", "Figma", "Git",
];

export default function About() {
  return (
    <section id="about" className="py-[120px] px-[5vw] bg-[#111113] border-y border-white/[0.07]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">

        {/* Visual side */}
        <div className="reveal w-full relative md:max-w-[520px] mx-auto md:mx-0">
          <div className="lg:w-full w-[100%] h-full aspect-square rounded-3xl bg-[#18181b] border border-white/[0.13] overflow-hidden relative">
            <Image
              src="/images/portfolio_pic.jpeg"
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>
          {/* Float badge bottom-right */}
          <div className="absolute -bottom-5 -right-5 bg-[#1c1c1f] border border-white/[0.13] rounded-[14px] px-4 py-3 flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-emerald-300 flex-shrink-0" />
            <div>
              <div className="text-[12px] font-semibold text-zinc-100">Open to Work</div>
              <div className="text-[11px] text-zinc-500">Remote / Lagos</div>
            </div>
          </div>
          {/* Float badge top-left */}
          <div className="absolute -top-4 -left-8 bg-[#1c1c1f] border border-white/[0.13] rounded-[14px] px-4 py-3 flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
            <div>
              <div className="text-[12px] font-semibold text-zinc-100">Next.js Expert</div>
              <div className="text-[11px] text-zinc-500">App Router</div>
            </div>
          </div>
        </div>

        {/* Text side */}
        <div className="max-w-[520px]">
          <SectionLabel className="reveal">About Me</SectionLabel>
          <h2 className="reveal reveal-delay-1 text-[clamp(32px,4vw,52px)] font-extrabold tracking-[-2px] leading-[1.05] mb-4">
            I turn{" "}
            <em className="font-instrument italic font-normal text-zinc-500">complex logic</em> into clean UI
          </h2>
          <div className="reveal reveal-delay-2 space-y-5">
            <p className="text-[16px] text-zinc-500 leading-[1.8]">
              Frontend engineer specialising in{" "}
              <strong className="text-zinc-100 font-semibold">fintech UIs</strong>. I&apos;ve built
              production systems that handle real money and real users —
              including the Tulupay multi-currency dashboard and mobile app.
            </p>
            <p className="text-[16px] text-zinc-500 leading-[1.8]">
              My sweet spot is the intersection of{" "}
              <strong className="text-zinc-100 font-semibold">beautiful UI</strong> and{" "}
              <strong className="text-zinc-100 font-semibold">complex system logic</strong>: authentication flows,
              real-time data feeds, API integration, and interfaces
              that feel effortless to use.
            </p>
            <p className="text-[16px] text-zinc-500 leading-[1.8]">
              Based in <strong className="text-zinc-100 font-semibold">Lagos, Nigeria</strong> — working with teams worldwide.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-8">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="hover-target px-[14px] py-[6px] bg-[#18181b] border border-white/[0.07] rounded-full text-[12px] font-dm-mono text-zinc-500 transition-colors duration-200 hover:border-emerald-300 hover:text-emerald-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
