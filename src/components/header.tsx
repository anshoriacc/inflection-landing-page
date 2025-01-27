import { Suspense } from "react";

import { SearchInput } from "./search-input";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { NavItem } from "./nav-item";
import { InflectionIcon } from "@/assets/icons/inflection";
import Link from "next/link";

const links = [
  { url: "/courses", label: "Courses" },
  { url: "/doctors", label: "Find a Doctor" },
  { url: "/employers", label: "For Employers" },
  { url: "/signin", label: "Sign In" },
];

export const Header = () => {
  return (
    <header className="border-b-background-alt sticky top-0 flex h-15 items-center justify-end gap-4 border-b bg-white px-4 font-medium sm:px-6">
      <nav className="hidden items-center gap-4 md:flex">
        {links.map(link => (
          <NavItem key={link.url} href={link.url}>
            {link.label}
          </NavItem>
        ))}
      </nav>

      <Suspense>
        <SearchInput />
      </Suspense>

      <Sheet>
        <SheetTrigger className="hover:bg-background rounded-md p-1 transition-all md:hidden">
          <Menu />
        </SheetTrigger>
        <SheetContent className="space-y-4 bg-white">
          <SheetTitle>
            <Link href="/">
              <InflectionIcon className="fill-primary w-36" />
            </Link>
          </SheetTitle>
          <div className="flex flex-col gap-2">
            {links.map(link => (
              <NavItem
                key={link.url}
                href={link.url}
                className="hover:bg-background rounded-md p-2 transition-all">
                {link.label}
              </NavItem>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};
