import SectionLabel from "./SectionLabel";

const SKILLS = [
  {
    icon: "⚡",
    name: "Web2 Frontend",
    desc: "Production-grade Next.js applications with SSR, ISR, and App Router. Performance-first with Core Web Vitals optimisation.",
    tags: ["Next.js 14", "React 18", "TypeScript", "Tailwind", "Zustand", "React Query"],
    color: "web2",
    iconBg: "bg-blue-400/10",
    delay: "",
  },
  {
    icon: "🔗",
    name: "Web3 & DeFi",
    desc: "Wallet integrations, on-chain reads/writes, DeFi protocol UIs, NFT marketplaces and DAO governance dashboards.",
    tags: ["Ethers.js", "wagmi", "viem", "RainbowKit", "Solidity", "The Graph"],
    color: "web3",
    iconBg: "bg-emerald-300/10",
    delay: "reveal-delay-1",
  },
  {
    icon: "🛠",
    name: "Tooling & APIs",
    desc: "REST and GraphQL API integration, auth flows (WebAuthn, OAuth, JWT), CI/CD pipelines and deployment strategies.",
    tags: ["Node.js", "Axios", "GraphQL", "WebAuthn", "Vercel", "Docker"],
    color: "tools",
    iconBg: "bg-orange-400/10",
    delay: "reveal-delay-2",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-[120px] px-[5vw]">
      <SectionLabel className="reveal">Expertise</SectionLabel>
      <h2 className="reveal reveal-delay-1 text-[clamp(32px,4vw,52px)] font-extrabold tracking-[-2px] leading-[1.05] mb-4">
        What I bring{" "}
        <em className="font-instrument italic font-normal text-zinc-500">to the table</em>
      </h2>
      <p className="reveal reveal-delay-2 text-[16px] text-zinc-500 max-w-[560px] leading-[1.7] mb-16">
        A full-spectrum frontend developer with deep roots in modern web standards and
        blockchain-native development patterns.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SKILLS.map((s) => (
          <div
            key={s.name}
            className={`hover-target reveal ${s.delay} project-card-accent accent-${s.color} relative bg-[#1c1c1f] border border-white/[0.07] rounded-[20px] p-7 transition-all duration-200 hover:border-white/[0.13] hover:-translate-y-1 overflow-hidden`}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-[22px] mb-4 ${s.iconBg}`}>
              {s.icon}
            </div>
            <div className="text-[16px] font-bold mb-2">{s.name}</div>
            <p className="text-[13px] text-zinc-500 leading-[1.6] mb-4">{s.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-dm-mono px-2.5 py-1 rounded-full bg-[#18181b] border border-white/[0.07] text-zinc-600"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
