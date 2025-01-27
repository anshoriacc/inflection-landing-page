"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { TExpert } from "@/data/experts";
import { ChevronLeftIcon } from "@/assets/icons/chevron-left";
import { ChevronRightIcon } from "@/assets/icons/chevron-right";
import { Button } from "../ui/button";

type Props = {
  expertList: Array<TExpert>;
};

export const Testimony = ({ expertList }: Props) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("right");
  const [isAnimating, setIsAnimating] = useState(false);

  const next = () => {
    if (isAnimating) return;
    setDirection("right");
    setIsAnimating(true);
    setCurrent(prev => (prev + 1) % expertList.length);
  };

  const previous = () => {
    if (isAnimating) return;
    setDirection("left");
    setIsAnimating(true);
    setCurrent(prev => (prev - 1 + expertList.length) % expertList.length);
  };

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  return (
    <section>
      <div className="bg-background flex aspect-[3/4] w-full flex-col justify-end gap-6 rounded-xl p-6">
        <div className="relative overflow-hidden">
          <div
            key={current ?? 0}
            className={cn(
              "transform transition-all duration-500 ease-in-out",
              isAnimating && direction === "right" && "animate-slide-left",
              isAnimating && direction === "left" && "animate-slide-right",
            )}>
            <div className="space-y-8">
              <p className="font-lora text-2xl leading-relaxed font-semibold italic sm:text-3xl">
                &quot;{expertList[current ?? 0]?.quote}&quot;
              </p>

              <div className="border-background grid grid-cols-[76px_1fr] gap-2 sm:gap-3">
                <div className="aspect-square overflow-hidden rounded-full">
                  <Image
                    src={expertList[current ?? 0]?.photo}
                    alt={expertList[current ?? 0]?.name}
                    draggable={false}
                    className="h-full w-full"
                  />
                </div>

                <div className="[&>*]:line-clamp-1">
                  <h3
                    title={expertList[current ?? 0]?.name}
                    className="text-lg font-semibold">
                    {expertList[current ?? 0]?.name}
                  </h3>

                  <h4
                    title={expertList[current ?? 0]?.title}
                    className="text-neutral-500">
                    {expertList[current ?? 0]?.title}
                  </h4>

                  <h4
                    title={expertList[current ?? 0]?.institution}
                    className="text-neutral-500">
                    {expertList[current ?? 0]?.institution}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button
            onClick={previous}
            aria-label="Previous testimony"
            className="flex size-10 justify-center rounded-full p-0">
            <ChevronLeftIcon className="size-6 stroke-white" />
          </Button>

          <Button
            onClick={next}
            aria-label="Next testimony"
            className="flex size-10 justify-center rounded-full p-0">
            <ChevronRightIcon className="size-6 stroke-white" />
          </Button>
        </div>
      </div>
    </section>
  );
};
