import { Metadata } from "next";
import { Suspense } from "react";

import {
  CourseList,
  CourseListPlaceholder,
} from "@/components/courses/course-list";
import { HeroList } from "@/components/hero";
import { TopicList } from "@/components/courses/topic-list";
import { LessonList } from "@/components/courses/lesson-list";
import { ReadList } from "@/components/courses/read-list";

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

      <Suspense fallback={<CourseListPlaceholder />}>
        <CourseList />
      </Suspense>

      <LessonList />

      <ReadList />

      <TopicList />
    </main>
  );
}
