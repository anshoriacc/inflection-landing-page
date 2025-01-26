import { Metadata } from "next";
import { notFound } from "next/navigation";

import { HeroDetail } from "@/components/hero";
import courseData from "@/data/courses";

type Props = {
  params: Promise<{ slug: string }>;
};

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
    <main className="min-h-[calc(100dvh-60px)]">
      <HeroDetail data={course} />
    </main>
  );
}
