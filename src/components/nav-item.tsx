"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import Link, { LinkProps } from "next/link";

import { cn } from "@/lib/utils";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & LinkProps;

export const NavItem = ({ className, ...props }: Props) => {
  const pathname = usePathname();

  const isActive = useMemo(() => {
    if (props.href === "/") return pathname === props.href;

    return pathname.startsWith(props.href);
  }, [pathname, props.href]);

  return (
    <Link
      className={cn(
        "rounded-md px-2 py-1 transition-all",
        isActive && "bg-background-alt",
        !isActive && "hover:bg-background",
        className,
      )}
      {...props}
    />
  );
};
