"use client";
interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-medium text-emerald-300 tracking-[0.15em] uppercase mb-4 ${className}`}
    >
      <span className="w-6 h-px bg-emerald-300 block" />
      {children}
    </div>
  );
}
