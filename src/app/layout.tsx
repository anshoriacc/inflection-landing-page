import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next";
import { Inter, Lora } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Inflection",
    default: "Inflection — Fertility-focused app",
  },
  description:
    "Inflection, fertility-focused app that provide course for patients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(inter.variable, lora.variable)}>
        <NuqsAdapter>
          <div className="mx-auto max-w-390 overflow-hidden text-sm text-neutral-900 sm:text-base">
            <Header />
            {children}
            <Footer />
          </div>
        </NuqsAdapter>
      </body>
    </html>
  );
}
