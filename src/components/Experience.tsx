import SectionLabel from "./SectionLabel";

const EXPERIENCE = [
  {
    date: "2023 – Present",
    role: "Frontend Engineer",
    company: "Tulupay / Purse Financial",
    dotColor: "bg-emerald-300",
    shadowColor: "shadow-[0_0_0_4px_rgba(110,231,183,0.15)]",
    bullets: [
      "Implemented WebAuthn biometric login (fingerprint + Face ID) with credential persistence",
      "Built the multi-currency account switcher and transaction management system",
      "Architected a custom axios hook layer for consistent REST API integration",
      "Reduced bundle size by 34% through code splitting and dynamic imports",
    ],
  },
  {
    date: "2022 – 2023",
    role: "Web3 Frontend Developer",
    company: "DeFi Protocol (Contract)",
    dotColor: "bg-blue-400",
    shadowColor: "shadow-[0_0_0_4px_rgba(96,165,250,0.15)]",
    bullets: [
      "Built wallet connection flow supporting MetaMask, WalletConnect, Coinbase Wallet",
      "Implemented real-time APY calculations and vault performance charts",
      "Created transaction status tracking with on-chain event listeners",
    ],
  },
  {
    date: "2021 – 2022",
    role: "Frontend Developer",
    company: "Tech Startup — Lagos",
    dotColor: "bg-violet-400",
    shadowColor: "shadow-[0_0_0_4px_rgba(167,139,250,0.15)]",
    bullets: [
      "Built reusable component library with 50+ documented components",
      "Integrated third-party payment APIs and KYC verification flows",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-[120px] px-[5vw]">
      <SectionLabel className="reveal">Career</SectionLabel>
      <h2 className="reveal reveal-delay-1 text-[clamp(32px,4vw,52px)] font-extrabold tracking-[-2px] leading-[1.05] mb-4">
        Where I&apos;ve{" "}
        <em className="font-instrument italic font-normal text-zinc-500">built things</em>
      </h2>
      <p className="reveal reveal-delay-2 text-[16px] text-zinc-500 max-w-[560px] leading-[1.7] mb-16">
        A track record of shipping meaningful products at the intersection of finance and technology.
      </p>

      <div className="relative max-w-[800px]">
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.07]" />

        {EXPERIENCE.map((e, i) => (
          <div
            key={e.role}
            className={`reveal ${i > 0 ? `reveal-delay-${i}` : ""} relative pl-10 ${
              i < EXPERIENCE.length - 1 ? "pb-14" : ""
            }`}
          >
            {/* Dot */}
            <div
              className={`absolute left-[-5px] top-1 w-[11px] h-[11px] rounded-full border-2 border-[#09090b] ${e.dotColor} ${e.shadowColor}`}
            />
            <div className="text-[12px] font-dm-mono text-zinc-600 mb-2">{e.date}</div>
            <div className="text-[20px] font-bold tracking-tight mb-1">{e.role}</div>
            <div className="text-[14px] text-emerald-300 font-medium mb-4">{e.company}</div>
            <ul className="list-disc pl-4 space-y-1.5">
              {e.bullets.map((b) => (
                <li key={b} className="text-[14px] text-zinc-500 leading-[1.7] marker:text-emerald-300">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
