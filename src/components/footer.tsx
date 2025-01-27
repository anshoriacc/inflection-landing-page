import Link from "next/link";
import Image from "next/image";

import { WomenOwnedIcon } from "@/assets/icons/women-owned";
import { InflectionIcon } from "@/assets/icons/inflection";
import deborahImg from "@/assets/images/deborah.png";

const links = [
  { url: "/courses", label: "Courses" },
  { url: "/doctors", label: "Find a Doctor" },
  { url: "/reviews", label: "Share a Review" },
  { url: "/employers", label: "For Employers" },
  { url: "/doctors", label: "For Doctors and Clinics" },
  { url: "/providers", label: "All US Providers" },
  { url: "mailto:info@fertilityiq.com", label: "info@fertilityiq.com" },
  { url: "/terms", label: "Terms of Use" },
  { url: "/privacy-policy", label: "Privacy Policy" },
  { url: "/faq", label: "FAQs" },
];

export const Footer = () => {
  return (
    <footer className="bg-primary flex flex-col gap-4 p-4 text-white sm:p-6">
      <div className="flex flex-col items-center justify-between gap-4 py-12 sm:flex-row sm:gap-6">
        <Link href="/">
          <InflectionIcon className="w-36 fill-white" />
        </Link>

        <div className="flex items-center gap-6">
          <WomenOwnedIcon className="w-28 fill-white" />

          <Image
            src={deborahImg}
            alt="Deborah, Women Owned Founder"
            priority
            draggable={false}
            className="size-20 rounded-full border-4 border-white sm:size-28"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-4 font-medium md:items-start">
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            {links.slice(0, 6).map((link, index) => (
              <Link key={index} href={link.url} className="underline">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="bg-accent/50 h-[1] w-4/5 md:hidden" />

          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            {links.slice(6).map((link, index) => (
              <Link key={index} href={link.url} className="underline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-accent/50 h-[1] w-4/5 md:hidden" />

        <p className="text-center md:max-w-120 md:text-right">
          Our content is for informational purpose only — it&apos;s not a
          substitute for medical advice, diagnosis, or treatment.{" "}
        </p>
      </div>
    </footer>
  );
};
