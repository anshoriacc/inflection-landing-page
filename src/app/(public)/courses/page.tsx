import { Metadata } from "next";
import { Suspense } from "react";

import { Hero } from "@/components/hero";
import { CourseList } from "@/components/courses/course-list";
import { Tabs } from "@/components/courses/tabs";

export const metadata: Metadata = {
  title: "Courses",
};

export default function CoursesPage() {
  return (
    <div>
      <Hero
        title="Courses"
        description="Explore 30+ courses and 200+ lessons taught by experts in their field."
      />

      <Suspense>
        <Tabs />

        <CourseList />
      </Suspense>
    </div>
  );
}
