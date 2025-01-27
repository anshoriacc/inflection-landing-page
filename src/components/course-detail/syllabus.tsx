"use client";

import { useState } from "react";

import { TSyllabus } from "@/data/courses";
import { ChevronRightIcon } from "@/assets/icons/chevron-right";
import { abbreviateTime, cn } from "@/lib/utils";

type Props = {
  syllabus: Array<TSyllabus>;
};

export const Syllabus = ({ syllabus }: Props) => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setExpandedItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index],
    );
  };

  return (
    <section className="flex flex-col gap-4 sm:gap-6">
      <h2>Course syllabus</h2>

      <div className="flex flex-col gap-4 sm:gap-6">
        {syllabus.map((item, index) => (
          <div
            key={index}
            className="border-background-alt overflow-hidden rounded-xl border">
            <div
              className={cn(
                "hover:bg-background flex items-center justify-between p-4 transition-all",
                item.topics.length > 0 ? "cursor-pointer" : "cursor-default",
              )}
              onClick={() => toggleItem(index)}>
              <div className="flex-1">
                <div className="text-neutral-500">Lesson {index + 1}</div>
                <div className="font-lora text-2xl font-medium">
                  {item.title}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-neutral-500">
                  {abbreviateTime(item.duration ?? 0)}
                </span>

                {item.topics.length > 0 ? (
                  <ChevronRightIcon
                    className={cn(
                      "size-5 stroke-neutral-500 transition-transform",
                      expandedItems.includes(index) && "rotate-90 transform",
                    )}
                  />
                ) : (
                  <div className="size-5" />
                )}
              </div>
            </div>

            {item.topics.length > 0 && (
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  expandedItems.includes(index) ? "max-h-96" : "max-h-0",
                )}>
                <div className="bg-background flex flex-col">
                  {item.topics.map((topic, topicIndex) => (
                    <div
                      key={topicIndex}
                      className="border-b-background-alt border-b p-3 text-neutral-500 last:border-b-0">
                      {topic}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
