import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Aivory Studio",
  description:
    "Premium website design, development, SEO, maintenance, and support for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen bg-[#0B0F14] text-[#F8FAFC] antialiased`}
      >
        <div className="relative isolate overflow-x-clip">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.24),_transparent_32%),radial-gradient(circle_at_20%_20%,_rgba(195,255,58,0.12),_transparent_24%),radial-gradient(circle_at_80%_10%,_rgba(56,189,248,0.16),_transparent_26%)]" />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
