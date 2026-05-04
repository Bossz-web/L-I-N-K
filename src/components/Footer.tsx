const SOCIALS = [
  { icon: "⌨", href: "https://github.com/", label: "GitHub" },
  { icon: "𝕏", href: "https://twitter.com/", label: "Twitter" },
  { icon: "💼", href: "https://linkedin.com/in/", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="px-[5vw] py-12 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-6">
      <div className="text-[20px] font-extrabold text-zinc-100">
        lo<span className="text-emerald-300">.</span>dev
      </div>
      <div className="text-[13px] text-zinc-600">
        © {new Date().getFullYear()} Lolade · Built with Next.js &amp; Tailwind CSS
      </div>
      <div className="flex gap-3">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="hover-target w-10 h-10 rounded-[10px] bg-[#1c1c1f] border border-white/[0.07] flex items-center justify-center text-[16px] no-underline transition-all duration-200 hover:border-emerald-300 hover:-translate-y-0.5"
          >
            {s.icon}
          </a>
        ))}
      </div>
    </footer>
  );
}
