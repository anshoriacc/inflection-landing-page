import Link from "next/link";
import { Suspense } from "react";

import { MenuIcon } from "@/assets/icons/menu";
import { SearchInput } from "./search-input";
import { cn } from "@/lib/utils";

const links = [
  { url: "/courses", label: "Courses" },
  { url: "/doctors", label: "Find a Doctor" },
  { url: "/employers", label: "For Employers" },
  { url: "/signin", label: "Sign In" },
];

export const Header = () => {
  return (
    <header className="border-b-background-alt sticky top-0 z-100 flex h-15 items-center justify-end gap-4 border-b bg-white px-4 font-medium sm:px-6">
      <nav className="flex flex-1 items-center justify-end gap-4">
        {links.map(link => (
          <Link
            key={link.url}
            href={link.url}
            className={cn("md:flex", link.url !== "/courses" && "hidden")}>
            {link.label}
          </Link>
        ))}

        <Suspense>
          <SearchInput />
        </Suspense>

        <Link href="#" className="sticky top-[18px] right-6 z-100">
          <MenuIcon className="size-6 stroke-neutral-900" />
        </Link>
      </nav>
    </header>
  );
};
