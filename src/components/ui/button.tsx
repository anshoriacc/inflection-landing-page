import * as React from "react";

import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: React.Ref<HTMLButtonElement>;
};

export const Button = ({ className, ...props }: Props) => {
  return (
    <button
      className={cn(
        "bg-red hover:bg-red/90 flex h-10 w-fit cursor-pointer items-center rounded-md px-6 text-white transition-colors",
        className,
      )}
      {...props}
    />
  );
};
