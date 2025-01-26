import { Metadata } from "next";
import { Suspense } from "react";

import { HeroList } from "@/components/hero";
import { CourseList } from "@/components/courses/course-list";
import { LessonList } from "@/components/courses/lesson-list";
import { ReadList } from "@/components/courses/read-list";
import { TopicList } from "@/components/courses/topic-list";

export const metadata: Metadata = {
  title: "Courses",
};

export default function CoursesPage() {
  return (
    <main className="min-h-[calc(100dvh-60px)]">
      <HeroList
        title="Courses"
        description="Explore 30+ courses and 200+ lessons taught by experts in their field."
      />

      <Suspense fallback={"Loading..."}>
        <CourseList />
      </Suspense>

      <LessonList />

      <ReadList />

      <TopicList />
    </main>
  );
}
