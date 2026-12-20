import type { Metadata } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-chakra-petch",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DUOTECH — Inovação & Performance | Soluções Digitais e Hardware",
  description:
    "Duas mentes. Uma missão. Tecnologia em ação. Uma empresa focada em soluções digitais, sistemas web & cloud, manutenção de hardware e suporte especializado 24/7.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${chakraPetch.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#040d15] font-sans text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-cyan-100 overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
