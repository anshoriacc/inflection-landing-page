"use client";

import { useCallback, useEffect, useState } from "react";
import { useQueryState } from "nuqs";
import { usePathname, useRouter } from "next/navigation";

import { SearchIcon } from "@/assets/icons/search";
import { useDebounce } from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";

export const SearchInput = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [searchParams, setSearchParams] = useQueryState("q", {
    defaultValue: "",
  });
  const [search, setSearch] = useState(searchParams);
  const debouncedSearch = useDebounce(search);

  const handleFocus = useCallback(() => {
    if (pathname !== "/courses") router.push("/courses");
  }, [pathname, router]);

  useEffect(() => {
    setSearchParams(debouncedSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => {
    setSearch(searchParams);
  }, [searchParams]);

  return (
    <div
      className={cn(
        "relative h-8 w-full transition-all duration-500 has-[input:focus]:max-w-80",
        search.length ? "max-w-80" : "max-w-8",
      )}>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        onFocus={handleFocus}
        aria-label="search"
        placeholder="Search courses"
        className={cn(
          "peer focus:outline-background-alt h-full w-full rounded-full pr-8 focus:pl-3",
          search.length && "bg-background outline-background-alt pl-3 outline",
          !search.length && "not-focus:cursor-pointer",
        )}
      />

      <SearchIcon className="pointer-events-none absolute top-1 right-1 size-6 stroke-neutral-900" />
    </div>
  );
};
