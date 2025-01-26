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
          <CourseItem key={index} data={course} />
        ))}
      </div>
    </section>
  );
};
