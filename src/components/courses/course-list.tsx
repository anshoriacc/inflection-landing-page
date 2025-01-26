"use client";

import { useMemo } from "react";
import { useQueryState } from "nuqs";

import { tabs } from "./tabs";
import courseData from "@/data/courses.json";
import { CourseItem } from "./course-item";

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
    <main className="flex flex-col gap-4 p-4 pt-0 sm:gap-6 sm:p-6 sm:pt-0">
      <h2 className="font-medium">
        COURSES ({courseList.length ?? 0}) {tab}
      </h2>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
        {courseList.map((course, index) => (
          <CourseItem key={index} data={course} />
        ))}
      </section>
    </main>
  );
};
