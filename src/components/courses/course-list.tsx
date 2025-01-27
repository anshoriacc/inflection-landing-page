"use client";

import { useMemo } from "react";
import { useQueryState } from "nuqs";

import courseData from "@/data/courses";
import { CourseItem } from "./course-item";
import { Tabs, tabs } from "./tabs";

export const CourseList = () => {
  const [tab] = useQueryState("tab", { defaultValue: "all" });
  const activeTab = useMemo(
    () => (tabs.map(_tab => _tab.value).includes(tab) ? tab : "all"),
    [tab],
  );

  const courseList = useMemo(
    () =>
      activeTab !== "all"
        ? courseData.filter(course => course.category === activeTab)
        : courseData,
    [activeTab],
  );

  return (
    <section className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6">
      <Tabs />

      <h2 className="font-medium">COURSES ({courseList.length ?? 0})</h2>

      <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {courseList.map((course, index) => (
          <CourseItem key={index} course={course} />
        ))}
      </div>
    </section>
  );
};

export const CourseListPlaceholder = () => {
  return (
    <section className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6">
      <div className="border-background-alt flex h-10 gap-1 border-b">
        <div className="my-2 w-14 animate-pulse rounded-md bg-neutral-300" />
        <div className="my-2 w-18 animate-pulse rounded-md bg-neutral-300" />
        <div className="my-2 w-16 animate-pulse rounded-md bg-neutral-300" />
        <div className="my-2 w-16 animate-pulse rounded-md bg-neutral-300" />
      </div>

      <h2 className="font-medium">COURSES</h2>

      <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="relative aspect-[3/4] animate-pulse overflow-hidden rounded-xl bg-neutral-300"
          />
        ))}
      </div>
    </section>
  );
};
