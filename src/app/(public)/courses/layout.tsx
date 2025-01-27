import { Metadata } from "next";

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
  return children;
}
