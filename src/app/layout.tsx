
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lolade — Frontend Engineer | Web2 & Web3",
  description:
    "Frontend engineer specialising in Next.js fintech apps, DeFi interfaces, and Web3 integrations. Available for freelance and full-time roles.",
  keywords: ["frontend developer", "Next.js", "React", "Web3", "DeFi", "Lagos", "Nigeria"],
  openGraph: {
    title: "Lolade — Frontend Engineer",
    description: "Building pixel-perfect interfaces and on-chain experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#09090b] text-zinc-100 font-sans overflow-x-hidden cursor-none antialiased">
        {children}
      </body>
    </html>
  );
}
