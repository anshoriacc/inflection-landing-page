import { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: {
    template: "%s | Inflection Course",
    default: "Inflection Course",
  },
  description:
    "Inflection, fertility-focused app that provide course for patients.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="text-neutral-900">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
