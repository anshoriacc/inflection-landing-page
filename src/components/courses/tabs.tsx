"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useQueryState } from "nuqs";

export const tabs = [
  { value: "all", label: "All" },
  { value: "introductory", label: "Introductory" },
  { value: "advanced", label: "Advanced" },
  { value: "population-specific", label: "Population Specific" },
];

export const Tabs = () => {
  const [tab, setTab] = useQueryState("tab", { defaultValue: "all" });
  const activeTab = useMemo(
    () => (tabs.map(_tab => _tab.value).includes(tab) ? tab : "all"),
    [tab],
  );
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const [underlineStyle, setUnderlineStyle] = useState({});

  useEffect(() => {
    const activeTabElement = tabRefs.current[activeTab];
    if (activeTabElement) {
      setUnderlineStyle({
        left: `${activeTabElement.offsetLeft}px`,
        width: `${activeTabElement.offsetWidth}px`,
      });
    }
  }, [activeTab]);

  return (
    <div className="relative overflow-x-auto">
      <div className="border-background-alt flex h-10 gap-1 border-b">
        {tabs.map(tab => (
          <button
            key={tab.value}
            ref={el => {
              tabRefs.current[tab.value] = el;
            }}
            className={cn(
              "flex cursor-pointer items-center px-3 font-medium text-nowrap transition-all",
              activeTab !== tab.value && "hover:opacity-70",
            )}
            onClick={() => setTab(tab.value)}>
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className="bg-primary absolute bottom-0 h-0.5 transition-all duration-300 ease-in-out"
        style={underlineStyle}
      />
    </div>
  );
};
