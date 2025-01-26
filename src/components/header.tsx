import Link from "next/link";
import React from "react";

const links = [
  { url: "/courses", label: "Courses" },
  { url: "/doctors", label: "Find a Doctor" },
  { url: "/employers", label: "For Employers" },
  { url: "/signin", label: "Sign In" },
];

export const Header = () => {
  return (
    <header className="flex h-15 items-center justify-end gap-4 border-b border-b-background-alt px-4 font-medium sm:px-6">
      <nav className="flex gap-4">
        {links.map(link => (
          <Link key={link.url} href={link.url}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};
