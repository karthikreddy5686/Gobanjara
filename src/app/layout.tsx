import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Providers } from "@/components/Providers";

const outfitSans = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const frauncesSerif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gobanjara - Your Journey, Designed Just for You",
  description: "Discover tailor-made travel experiences crafted around your interests, pace, and dreams — not pre-planned tours. Book Himalayan adventures and shop travel gear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfitSans.variable} ${frauncesSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-sand text-brand-dark dark:bg-brand-dark dark:text-brand-sand font-sans">
        <Providers>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
