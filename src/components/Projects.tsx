import SectionLabel from "./SectionLabel";

interface Project {
  type: string;
  dotColor: string;
  title: string;
  desc: string;
  tech: string[];
  span: string;
  delay?: string;
  hasCodeMockup?: boolean;
}

const PROJECTS: Project[] = [
  {
    type: "Fintech · Web2",
    dotColor: "bg-blue-400",
    title: "Tulupay — Multi-Currency Dashboard",
    desc: "A production Next.js fintech application with multi-currency account management, tab-based currency switching, biometric authentication (WebAuthn / Face ID / Fingerprint), transaction history, and statement downloads. Deeply integrated with the Purse REST API using a custom axios hook architecture.",
    tech: ["Next.js 14", "Tailwind CSS", "React Hot Toast", "WebAuthn", "Axios", "REST API"],
    span: "col-span-12 lg:col-span-7",
    hasCodeMockup: true,
  },
  {
    type: "DeFi · Web3",
    dotColor: "bg-emerald-300",
    title: "DeSwap — DEX Interface",
    desc: "A Uniswap-style decentralised exchange frontend with real-time price feeds, liquidity pool visualisation, slippage controls and multi-wallet support. Reads on-chain state via The Graph protocol and writes through wagmi hooks.",
    tech: ["wagmi", "viem", "RainbowKit", "The Graph", "Uniswap SDK"],
    span: "col-span-12 lg:col-span-5",
    delay: "reveal-delay-1",
  },
  {
    type: "NFT · Web3",
    dotColor: "bg-emerald-300",
    title: "NativeMint — NFT Marketplace",
    desc: "Mint, list and trade NFTs on Polygon. Lazy minting, IPFS metadata, royalty enforcement on-chain.",
    tech: ["Ethers.js", "IPFS", "ERC-721", "Polygon"],
    span: "col-span-12 md:col-span-6",
    delay: "reveal-delay-1",
  },
  {
    type: "DAO · Governance",
    dotColor: "bg-violet-400",
    title: "GovDAO — Voting Dashboard",
    desc: "Snapshot-based governance interface with proposal creation, voting power calculation, delegation and execution tracking.",
    tech: ["Snapshot.js", "GraphQL", "Next.js"],
    span: "col-span-12 md:col-span-6",
    delay: "reveal-delay-2",
  },
  {
    type: "SaaS · Analytics",
    dotColor: "bg-blue-400",
    title: "ChainMetrics — On-Chain Analytics",
    desc: "Portfolio tracker with wallet analytics, gas fee history, DeFi position monitoring and P&L calculations across chains.",
    tech: ["Recharts", "Alchemy API", "TypeScript"],
    span: "col-span-12 md:col-span-6",
    delay: "reveal-delay-1",
  },
];

function CodeMockup() {
  return (
    <div className="rounded-[14px] overflow-hidden bg-[#09090b] border border-white/[0.13] aspect-[16/10] flex items-center justify-center">
      <div className="w-[90%] h-[85%] rounded-[10px] p-4 bg-[#111113] font-dm-mono text-[11px] leading-relaxed text-zinc-600 overflow-hidden">
        <span className="text-zinc-600">{"// AccountDashboard.jsx"}</span>
        <br />
        <span className="text-violet-400">const</span>{" "}
        <span className="text-blue-400">accounts</span> = useCall(
        <span className="text-emerald-300">&apos;/accounts&apos;</span>)
        <br />
        <span className="text-violet-400">const</span> [tab, setTab] = useState(
        <span className="text-emerald-300">&apos;NGN&apos;</span>)
        <br />
        <br />
        <span className="text-zinc-600">{"// WebAuthn biometric auth"}</span>
        <br />
        <span className="text-violet-400">const</span> credential ={" "}
        <span className="text-violet-400">await</span>
        <br />
        &nbsp;&nbsp;navigator.credentials.get({"{"}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;publicKey: challenge
        <br />
        &nbsp;&nbsp;{"}"})
        <br />
        <br />
        <span className="text-zinc-600">{"// statusCode === \"00\" → success"}</span>
        <br />
        <span className="text-violet-400">if</span> (res.statusCode ==={" "}
        <span className="text-emerald-300">&quot;00&quot;</span>) {"{"}
        <br />
        &nbsp;&nbsp;toast.success(<span className="text-emerald-300">&quot;Authenticated&quot;</span>)
        <br />
        {"}"}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-[120px] px-[5vw] bg-[#111113] border-y border-white/[0.07]"
    >
      <SectionLabel className="reveal">Featured Work</SectionLabel>
      <h2 className="reveal reveal-delay-1 text-[clamp(32px,4vw,52px)] font-extrabold tracking-[-2px] leading-[1.05] mb-4">
        Projects that{" "}
        <em className="font-instrument italic font-normal text-zinc-500">ship &amp; scale</em>
      </h2>
      <p className="reveal reveal-delay-2 text-[16px] text-zinc-500 max-w-[560px] leading-[1.7] mb-16">
        Real-world applications built with production quality, performance focus and user-first
        thinking.
      </p>

      <div className="grid grid-cols-12 gap-5">
        {/* Tulupay — featured full-row */}
        <div className="reveal col-span-12 hover-target relative bg-[#1c1c1f] border border-white/[0.07] rounded-[20px] p-8 transition-all duration-200 hover:border-white/[0.13] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.1em] uppercase text-zinc-500 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 block" />
                Fintech · Web2
              </div>
              <h3 className="text-[clamp(20px,2.5vw,28px)] font-extrabold tracking-tight leading-[1.15] mb-3">
                Tulupay — Multi-Currency Dashboard
              </h3>
              <p className="text-[14px] text-zinc-500 leading-[1.7] mb-6">
                A production Next.js fintech application with multi-currency account management,
                tab-based currency switching, biometric authentication (WebAuthn / Face ID /
                Fingerprint), transaction history, and statement downloads. Deeply integrated with
                the Purse REST API using a custom axios hook architecture.
              </p>
              <div className="flex flex-wrap gap-2 mb-7">
                {["Next.js 14", "Tailwind CSS", "React Hot Toast", "WebAuthn", "Axios", "REST API"].map((t) => (
                  <span key={t} className="text-[11px] font-dm-mono px-2.5 py-1 rounded-[6px] bg-[#18181b] border border-white/[0.07] text-zinc-600">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href="#" className="inline-flex items-center gap-1.5 px-[18px] py-2 bg-emerald-300 text-[#09090b] text-[12px] font-bold rounded-lg no-underline transition-all hover:shadow-[0_8px_24px_rgba(110,231,183,0.3)] hover:-translate-y-px">
                  Live Demo ↗
                </a>
                <a href="#" className="inline-flex items-center gap-1.5 px-[18px] py-2 bg-transparent text-zinc-500 text-[12px] font-medium border border-white/[0.13] rounded-lg no-underline transition-all hover:text-zinc-100 hover:border-zinc-500">
                  GitHub →
                </a>
              </div>
            </div>
            <CodeMockup />
          </div>
        </div>

        {/* Other projects */}
        {PROJECTS.slice(1).map((p) => (
          <div
            key={p.title}
            className={`hover-target reveal ${p.delay ?? ""} ${p.span} relative bg-[#1c1c1f] border border-white/[0.07] rounded-[20px] p-8 flex flex-col transition-all duration-200 hover:border-white/[0.13] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden`}
          >
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.1em] uppercase text-zinc-500 mb-5">
              <span className={`w-1.5 h-1.5 rounded-full block ${p.dotColor}`} />
              {p.type}
            </div>
            <h3 className="text-[clamp(18px,2vw,24px)] font-extrabold tracking-tight leading-[1.15] mb-3">
              {p.title}
            </h3>
            <p className="text-[14px] text-zinc-500 leading-[1.7] mb-6 flex-1">{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-7">
              {p.tech.map((t) => (
                <span key={t} className="text-[11px] font-dm-mono px-2.5 py-1 rounded-[6px] bg-[#18181b] border border-white/[0.07] text-zinc-600">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3 mt-auto">
              <a href="#" className="inline-flex items-center gap-1.5 px-[18px] py-2 bg-emerald-300 text-[#09090b] text-[12px] font-bold rounded-lg no-underline transition-all hover:shadow-[0_8px_24px_rgba(110,231,183,0.3)] hover:-translate-y-px">
                View ↗
              </a>
              <a href="#" className="inline-flex items-center gap-1.5 px-[18px] py-2 bg-transparent text-zinc-500 text-[12px] font-medium border border-white/[0.13] rounded-lg no-underline transition-all hover:text-zinc-100 hover:border-zinc-500">
                Code →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
