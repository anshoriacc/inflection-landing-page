"use client";

import { useQueryState } from "nuqs";
import { useCallback, useMemo } from "react";
import { CircleX } from "lucide-react";

import courseData from "@/data/courses";
import { CourseItem } from "./course-item";
import { Tabs, tabs } from "./tabs";
import { Button } from "../ui/button";

export const CourseList = () => {
  const [tab] = useQueryState("tab", { defaultValue: "all" });
  const [search, setSearch] = useQueryState("q", { defaultValue: "" });

  const activeTab = useMemo(
    () => (tabs.map(_tab => _tab.value).includes(tab) ? tab : "all"),
    [tab],
  );

  const courseList = useMemo(
    () =>
      (activeTab !== "all"
        ? courseData.filter(course => course.category === activeTab)
        : courseData
      ).filter(course =>
        course.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [activeTab, search],
  );

  const handleClearSearch = useCallback(() => {
    setSearch("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6">
      <Tabs />

      <div className="flex items-center gap-4 sm:gap-6">
        <h2 className="font-medium">COURSES ({courseList.length ?? 0})</h2>

        {search && (
          <div className="flex items-center gap-2">
            <span className="text-neutral-500">keyword: {search} </span>

            <Button
              onClick={handleClearSearch}
              className="text-initial h-fit gap-0.5 rounded-full bg-neutral-200 px-1 text-sm hover:bg-neutral-100">
              <CircleX className="size-4 translate-y-[1px]" />
              Clear
            </Button>
          </div>
        )}
      </div>

      {courseList.length > 0 ? (
        <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {courseList.map((course, index) => (
            <CourseItem key={index} course={course} />
          ))}
        </div>
      ) : (
        <div>No courses found</div>
      )}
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
