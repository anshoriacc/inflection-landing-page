import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next";
import { Inter, Lora } from "next/font/google";

import { cn } from "@/lib/utils";
import "./globals.css";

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
        <NuqsAdapter>{children}</NuqsAdapter>
      </body>
    </html>
  );
}
