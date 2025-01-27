import Link from "next/link";
import { Suspense } from "react";

import { SearchInput } from "./search-input";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";

const links = [
  { url: "/courses", label: "Courses" },
  { url: "/doctors", label: "Find a Doctor" },
  { url: "/employers", label: "For Employers" },
  { url: "/signin", label: "Sign In" },
];

export const Header = () => {
  return (
    <header className="border-b-background-alt sticky top-0 flex h-15 items-center justify-end gap-4 border-b bg-white px-4 font-medium sm:px-6">
      <nav className="flex flex-1 items-center justify-end gap-4">
        {links.map(link => (
          <Link key={link.url} href={link.url} className="hidden md:flex">
            {link.label}
          </Link>
        ))}

        <Suspense>
          <SearchInput />
        </Suspense>

        <Sheet>
          <SheetTrigger className="hover:bg-background rounded-md p-1 transition-all md:hidden">
            <Menu />
          </SheetTrigger>
          <SheetContent className="bg-white">
            <SheetTitle>Inflection</SheetTitle>
            <div className="flex flex-col">
              {links.map(link => (
                <Link
                  key={link.url}
                  href={link.url}
                  className="hover:bg-background rounded-md p-2 transition-all">
                  {link.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};
