import Image from "next/image";
import { Eye } from "lucide-react";
import Link from "next/link";

import wave1 from "@/assets/wave1.svg";
import wave2 from "@/assets/wave2.svg";
import wave3 from "@/assets/wave3.svg";
import wave4 from "@/assets/wave4.svg";
import wave5 from "@/assets/wave5.svg";
import wave6 from "@/assets/wave6.svg";
import { TCourse } from "@/data/courses";
import { abbreviateNumber } from "@/lib/utils";

type Props = { course: TCourse };

const waves = [wave1, wave2, wave3, wave4, wave5, wave6];

export const CourseItem = ({ course }: Props) => {
  const randomWave = waves[course.id % waves.length];

  const expertsText = `Featured experts from ${course.experts
    .map(expert => expert.institution)
    .slice(0, 2)
    .join(
      ", ",
    )}${course.experts.length > 2 ? `, +${course.experts.length - 2} more` : ""}`;

  const views = abbreviateNumber(course.views);

  return (
    <div className="relative">
      <Link href={"/courses/" + course.slug} className="group">
        <div className="bg-background relative mx-auto aspect-[3/4] w-[90%] overflow-hidden rounded-xl p-4 pt-[33%] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-2 sm:w-full sm:p-6 sm:pt-[40%]">
          <div className="pointer-events-none absolute top-4 right-0 w-[200%] sm:top-6">
            <Image
              src={randomWave}
              alt="wave"
              priority
              draggable={false}
              className="w-full"
            />
          </div>

          <div className="relative flex h-full w-full flex-col gap-4 font-medium">
            <h3
              title={course.title}
              className="font-lora line-clamp-2 text-4xl leading-12 font-semibold lg:text-6xl lg:leading-20">
              {course.title}
            </h3>

            <p title={course.description} className="line-clamp-3">
              {course.description}
            </p>

            {course.experts.length > 0 && <p>{expertsText}</p>}
          </div>

          <div className="bg-background-alt text-beige absolute right-0 bottom-0 flex aspect-[4] items-center justify-center gap-2 rounded-tl-xl px-6 py-4">
            <Eye className="text-beige" />
            <span>{views}</span>
          </div>
        </div>
      </Link>

      <div className="bg-accent absolute top-0 left-1/2 -z-10 h-full w-[90%] -translate-x-1/2 rounded-xl sm:left-0 sm:w-full sm:translate-x-0" />
    </div>
  );
};
