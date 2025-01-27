import Link from "next/link";

import courseData, { TCourse } from "@/data/courses";
import { CourseItem } from "../courses/course-item";
import { Button } from "../ui/button";

type Props = {
  currentCourse: TCourse;
};

export const OtherCourseList = ({ currentCourse }: Props) => {
  const courseList = courseData
    .filter(course => course.slug !== currentCourse.slug)
    .sort(() => Math.random() - 0.5)
    .slice(0, 6);

  return (
    <section className="flex flex-col gap-4 px-4 py-20 sm:gap-6 sm:px-6">
      <h2>Other courses you might like</h2>

      <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {courseList.map((course, index) => (
          <CourseItem key={index} course={course} />
        ))}
      </div>

      <Link href="/courses" className="self-center">
        <Button>Explore All Courses</Button>
      </Link>
    </section>
  );
};
