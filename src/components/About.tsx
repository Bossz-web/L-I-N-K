import SectionLabel from "./SectionLabel";

const TAGS = [
  "Next.js","React","TypeScript","Tailwind CSS","Ethers.js",
  "wagmi","Solidity","Hardhat","Node.js","REST APIs","GraphQL","Figma",
];

export default function About() {
  return (
    <section id="about" className="py-[120px] px-[5vw] bg-[#111113] border-y border-white/[0.07]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">

        {/* Visual side */}
        <div className="reveal relative max-w-[420px] mx-auto md:mx-0">
          <div className="w-full aspect-square rounded-3xl bg-[#18181b] border border-white/[0.13] overflow-hidden relative">
            <div className="w-full h-full flex items-center justify-center text-[100px] bg-gradient-to-br from-emerald-300/10 to-blue-400/10">
              👩🏾‍💻
            </div>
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
          <div className="absolute top-5 -left-8 bg-[#1c1c1f] border border-white/[0.13] rounded-[14px] px-4 py-3 flex items-center gap-2.5">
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
            I speak both{" "}
            <em className="font-instrument italic font-normal text-zinc-500">Solidity</em> &amp; React
          </h2>
          <div className="reveal reveal-delay-2 space-y-5">
            <p className="text-[16px] text-zinc-500 leading-[1.8]">
              Frontend engineer with a deep focus on{" "}
              <strong className="text-zinc-100 font-semibold">fintech and decentralised applications</strong>. I&apos;ve built
              production systems that handle real money, real users and real blockchain transactions —
              including the Tulupay multi-currency dashboard and several DeFi protocol interfaces.
            </p>
            <p className="text-[16px] text-zinc-500 leading-[1.8]">
              My sweet spot is the intersection of{" "}
              <strong className="text-zinc-100 font-semibold">beautiful UI</strong> and{" "}
              <strong className="text-zinc-100 font-semibold">complex system logic</strong>: WebAuthn
              authentication, on-chain state management, real-time data feeds, and wallet integrations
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
