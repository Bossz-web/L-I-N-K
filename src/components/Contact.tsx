"use client";
import { useState } from "react";
import SectionLabel from "./SectionLabel";
import { HiOutlineMail } from "react-icons/hi";
import { FaGithub, FaXTwitter } from "react-icons/fa6";
import { HiOutlineDownload } from "react-icons/hi";

const [loading, setLoading] = useState(false)

const CONTACT_LINKS = [
  {
    icon: <HiOutlineMail size={18} />,
    label: "Email",
    value: "kolawolepsalmson@gmail.com",
    href: "mailto:kolawolepsalmson@gmail.com",
  },
  {
    icon: <FaGithub size={18} />,
    label: "GitHub",
    value: "github.com/Bossz-web",
    href: "https://github.com/Bossz-web",
  },
  {
    icon: <FaXTwitter size={18} />,
    label: "Twitter / X",
    value: "@Anon_jamaal",
    href: "https://x.com/anon_jamaal",
  },
];

const PROJECT_TYPES = [
  "Fintech Application",
  "Web Frontend (Next.js / React)",
  "Full-Time Role",
  "Freelance / Contract",
  "Other",
];

interface ToastState {
  show: boolean;
  message: string;
  success: boolean;
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", type: "", message: "" });
  const [toast, setToast] = useState<ToastState>({ show: false, message: "", success: true });

  const showToast = (message: string, success: boolean) => {
    setToast({ show: true, message, success });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 4000);
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      showToast("Please fill in all required fields.", false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        showToast(`Thanks ${form.name}! I'll get back to you soon.`, true);
        setForm({ name: "", email: "", type: "", message: "" });
      } else {
        showToast("Something went wrong. Please try again.", false);
      }
    } catch (err) {
      console.error("Contact form error:", err);
      showToast("Something went wrong. Please try again.", false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-[120px] px-[5vw] relative">

      {/* Section header */}
      <div className="reveal mb-16">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold tracking-[-2px] leading-[1.1] mb-4">
          Let&apos;s build something{" "}
          <em className="font-instrument italic font-normal text-zinc-500">great</em> together
        </h2>
        <p className="text-[16px] text-zinc-500 leading-[1.7] max-w-[520px]">
          Open for freelance projects, full-time roles and interesting collaborations. I respond
          within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">

        {/* Left — links + resume */}
        <div className="reveal flex flex-col gap-6">

          {/* Contact links */}
          <div className="flex flex-col gap-3">
            {CONTACT_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="hover-target flex items-center gap-3.5 px-5 py-4 bg-[#1c1c1f] border border-white/[0.07] rounded-xl no-underline text-zinc-100 transition-all duration-200 hover:border-emerald-300 hover:translate-x-1 group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#18181b] flex items-center justify-center text-emerald-300 flex-shrink-0">
                  {l.icon}
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.08em] text-zinc-500">{l.label}</div>
                  <div className="text-[14px] font-semibold">{l.value}</div>
                </div>
                <span className="ml-auto text-zinc-500 text-lg transition-all duration-200 group-hover:translate-x-1 group-hover:text-emerald-300">
                  →
                </span>
              </a>
            ))}
          </div>

          {/* Resume download */}
          <a
            href="/Lolade_Resume.pdf"
            download="Lolade_Resume.pdf"
            className="hover-target flex items-center justify-between gap-3.5 px-5 py-4 bg-emerald-300/5 border border-emerald-300/20 rounded-xl no-underline text-zinc-100 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-300/10 group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-300/10 flex items-center justify-center text-emerald-300 flex-shrink-0">
                <HiOutlineDownload size={18} />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-zinc-500">Resume</div>
                <div className="text-[14px] font-semibold">Download CV</div>
              </div>
            </div>
            <span className="text-[12px] font-medium px-3 py-1.5 bg-emerald-300/10 border border-emerald-300/20 rounded-lg text-emerald-300 group-hover:bg-emerald-300 group-hover:text-[#09090b] transition-all duration-200">
              PDF ↓
            </span>
          </a>

        </div>

        {/* Right — form */}
        <div className="reveal reveal-delay-2">
          <div className="flex items-center gap-3 text-[11px] font-medium text-emerald-300 tracking-[0.15em] uppercase mb-6">
            <span className="w-6 h-px bg-emerald-300 block" />
            Send a Message
          </div>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[12px] font-semibold tracking-[0.05em] text-zinc-500 uppercase">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="bg-[#1c1c1f] border border-white/[0.13] rounded-xl px-4 py-3 text-zinc-100 font-sans text-[14px] outline-none transition-all duration-200 focus:border-emerald-300 focus:shadow-[0_0_0_3px_rgba(110,231,183,0.12)] placeholder:text-zinc-700"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[12px] font-semibold tracking-[0.05em] text-zinc-500 uppercase">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="bg-[#1c1c1f] border border-white/[0.13] rounded-xl px-4 py-3 text-zinc-100 font-sans text-[14px] outline-none transition-all duration-200 focus:border-emerald-300 focus:shadow-[0_0_0_3px_rgba(110,231,183,0.12)] placeholder:text-zinc-700"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[12px] font-semibold tracking-[0.05em] text-zinc-500 uppercase">
                Project Type
              </label>
              <select
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                className="bg-[#1c1c1f] border border-white/[0.13] rounded-xl px-4 py-4 text-zinc-100 font-sans text-[14px] outline-none transition-all duration-200 focus:border-emerald-300 focus:shadow-[0_0_0_3px_rgba(110,231,183,0.12)]"
              >
                <option value="" className="bg-[#18181b]">Select a project type...</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#18181b]">{t}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[12px] font-semibold tracking-[0.05em] text-zinc-500 uppercase">
                Message
              </label>
              <textarea
                placeholder="Tell me about your project, timeline and budget..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                rows={5}
                className="bg-[#1c1c1f] border border-white/[0.13] rounded-xl px-4 py-3 text-zinc-100 font-sans text-[14px] outline-none transition-all duration-200 focus:border-emerald-300 focus:shadow-[0_0_0_3px_rgba(110,231,183,0.12)] resize-y placeholder:text-zinc-700"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="mt-2 w-full py-[14px] bg-emerald-300 disabled:opacity-50 ..."
            >
              {loading ? "Sending..." : "Send Message →"}
            </button>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-10 right-10 z-[9999] flex items-center gap-2.5 px-5 py-3.5 bg-[#1c1c1f] rounded-xl text-[14px] font-medium transition-all duration-300 border ${toast.success ? "border-emerald-300/40" : "border-orange-400/40"
          } ${toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5 pointer-events-none"}`}
      >
        <span className={toast.success ? "text-emerald-300" : "text-orange-400"}>
          {toast.success ? "✓" : "⚠"}
        </span>
        <span>{toast.message}</span>
      </div>
    </section>
  );
}