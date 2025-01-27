import { Metadata } from "next";
import { notFound } from "next/navigation";

import { cn } from "@/lib/utils";
import courseData from "@/data/courses";
import { HeroDetail } from "@/components/hero";
import { ExpertList } from "@/components/course-detail/expert-list";
import { CourseAbout } from "@/components/course-detail/about";
import { Testimony } from "@/components/course-detail/testimony";
import { VerifiedIcon } from "@/assets/icons/verified";
import { Syllabus } from "@/components/course-detail/syllabus";
import { OtherCourseList } from "@/components/course-detail/other-course-list";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return courseData.map(course => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;

  const course = courseData.find(course => course.slug === slug);

  return {
    title: course?.title,
    description: course?.description,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const slug = (await params).slug;

  const course = courseData.find(course => course.slug === slug);

  if (!course) notFound();

  return (
    <main
      className={cn(
        "min-h-[calc(100dvh-60px)]",
        "[&_h2]:font-lora [&_h2]:line-clamp-1 [&_h2]:text-4xl [&_h2]:leading-12 [&_h2]:font-semibold",
      )}>
      <HeroDetail course={course} />

      {course.experts.length > 0 && <ExpertList expertList={course.experts} />}

      <section id="price" className="grid grid-cols-1 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <section className="flex flex-col gap-20">
          <section className="grid h-fit grid-cols-[1fr_auto] items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 font-medium">
              <VerifiedIcon className="fill-green" />
              <div>
                <p>Full refund within 30 days, no question asked</p>
                <p>Eligible for FSA/HSA</p>
              </div>
            </div>

            <span className="font-lora text-4xl font-semibold">
              ${course.price}
            </span>
          </section>

          <Syllabus syllabus={course.syllabus} />
        </section>

        {course.experts.length > 0 && <Testimony expertList={course.experts} />}
      </section>

      <CourseAbout about={course.about} />

      <OtherCourseList currentCourse={course} />
    </main>
  );
}
