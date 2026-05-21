"use client";
import SectionLabel from "./SectionLabel";

const FEATURES = [
  {
    icon: "🔐",
    title: "Wallet Integration",
    desc: "MetaMask, WalletConnect v2, Coinbase Wallet and Safe multisig — with wagmi + viem for type-safe contract interactions.",
    delay: "",
  },
  {
    icon: "📊",
    title: "On-Chain Data",
    desc: "Subgraph queries via The Graph, Alchemy/Infura RPC calls, event listener UIs and real-time price feeds from Chainlink oracles.",
    delay: "reveal-delay-1",
  },
  {
    icon: "📝",
    title: "Smart Contract UI",
    desc: "ERC-20 / ERC-721 / ERC-1155 interfaces, Uniswap V3 integration, Compound/Aave lending UIs and custom protocol dashboards.",
    delay: "reveal-delay-2",
  },
  {
    icon: "⛓",
    title: "Multi-Chain",
    desc: "Ethereum, Polygon, Arbitrum, Optimism, Base — with automatic chain switching and cross-chain bridge UI patterns.",
    delay: "reveal-delay-3",
  },
];

const CHAINS = [
  { emoji: "⬡", name: "Ethereum", detail: "Mainnet + Goerli" },
  { emoji: "🟣", name: "Polygon", detail: "PoS + zkEVM" },
  { emoji: "🔵", name: "Arbitrum", detail: "One + Nova" },
  { emoji: "🔴", name: "Optimism", detail: "OP Mainnet" },
  { emoji: "🔷", name: "Base", detail: "Coinbase L2" },
  { emoji: "🌕", name: "BNB Chain", detail: "BSC Mainnet" },
];

export default function Web3() {
  return (
    <section id="web3" className="py-[120px] px-[5vw] bg-[#111113] border-y border-white/[0.07]">
      <SectionLabel className="reveal">Blockchain</SectionLabel>
      <h2 className="reveal reveal-delay-1 text-[clamp(32px,4vw,52px)] font-extrabold tracking-[-2px] leading-[1.05] mb-4">
        Native to{" "}
        <em className="font-instrument italic font-normal text-zinc-500">Web3</em>
      </h2>
      <p className="reveal reveal-delay-2 text-[16px] text-zinc-500 max-w-[560px] leading-[1.7] mb-16">
        Not just a Web2 dev who learned wallets — I understand the full stack from smart contract ABI
        to user-facing UI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-15 md:gap-[60px] items-start">
        {/* Features */}
        <div className="flex flex-col gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`hover-target reveal ${f.delay} flex gap-5 p-6 bg-[#1c1c1f] border border-white/[0.07] rounded-[20px] transition-colors duration-200 hover:border-emerald-300/30`}
            >
              <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-emerald-300/10 flex items-center justify-center text-[20px]">
                {f.icon}
              </div>
              <div>
                <div className="text-[15px] font-bold mb-1.5">{f.title}</div>
                <div className="text-[13px] text-zinc-500 leading-[1.6]">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Chains */}
        <div className="reveal reveal-delay-1">
          <div className="flex items-center gap-3 text-[11px] font-medium text-emerald-300 tracking-[0.15em] uppercase mb-4">
            <span className="w-6 h-px bg-emerald-300 block" />
            Chains I&apos;ve Shipped On
          </div>
          <div className="grid grid-cols-2 gap-3">
            {CHAINS.map((c) => (
              <div
                key={c.name}
                className="hover-target bg-[#1c1c1f] border border-white/[0.07] rounded-xl px-5 py-4 transition-all duration-200 hover:border-white/[0.13] hover:scale-[1.02]"
              >
                <div className="text-[28px] mb-2">{c.emoji}</div>
                <div className="text-[14px] font-bold">{c.name}</div>
                <div className="text-[12px] text-zinc-500 font-dm-mono">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
