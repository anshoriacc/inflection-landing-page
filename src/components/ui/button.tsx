import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

export const Button = ({
  className,
  asChild = false,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "bg-red hover:bg-red/90 flex h-10 w-fit cursor-pointer items-center rounded-md px-6 text-white transition-colors",
        className,
      )}
      {...props}
    />
  );
};
