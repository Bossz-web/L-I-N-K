"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  // { href: "#web3", label: "Web3" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] px-[5vw] h-16 flex items-center justify-between border-b border-white/[0.07] backdrop-blur-xl transition-all duration-300 ${scrolled ? "bg-[#09090b]/95" : "bg-[#09090b]/80"
          }`}
      >
        <Link href="#" className="text-[18px] font-extrabold text-zinc-100 no-underline tracking-tight">
          Ololade<span className="text-emerald-300">_</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-zinc-500 no-underline text-[13px] font-medium tracking-[0.05em] uppercase hover:text-zinc-100 transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 bg-emerald-300/10 border border-emerald-300/30 rounded-lg text-emerald-300 text-[13px] font-medium hover:bg-emerald-300/20 hover:border-emerald-300 transition-all duration-200"
          >
            Hire Me →
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={`md:hidden flex flex-col gap-[5px] cursor-none border-none p-2 rounded-lg transition-colors duration-200 ${menuOpen ? "bg-emerald-300/10" : "bg-transparent"
            }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 rounded block transition-colors duration-200 ${menuOpen ? "bg-emerald-300" : "bg-zinc-100"}`} />
          <span className={`w-6 h-0.5 rounded block transition-colors duration-200 ${menuOpen ? "bg-emerald-300" : "bg-zinc-100"}`} />
          <span className={`w-6 h-0.5 rounded block transition-colors duration-200 ${menuOpen ? "bg-emerald-300" : "bg-zinc-100"}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[99] bg-[#09090b] flex flex-col items-center justify-center gap-8">
          <button
            className="absolute top-5 right-[5vw] text-[28px] text-zinc-400 cursor-none bg-transparent border-none"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
          {[...links, { href: "#contact", label: "Contact" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-[32px] font-extrabold text-zinc-100 no-underline tracking-tight hover:text-emerald-300 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
