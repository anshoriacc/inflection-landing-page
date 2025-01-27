import Link from "next/link";
import Image from "next/image";

import wave1 from "@/assets/wave1.svg";
import wave2 from "@/assets/wave2.svg";
import wave3 from "@/assets/wave3.svg";
import wave4 from "@/assets/wave4.svg";
import wave5 from "@/assets/wave5.svg";
import wave6 from "@/assets/wave6.svg";
import { ClockIcon } from "@/assets/icons/clock";
import { PresentationIcon } from "@/assets/icons/presentation";
import { ChevronRightIcon } from "@/assets/icons/chevron-right";
import { TCourse } from "@/data/courses";
import { Button } from "./ui/button";
import { abbreviateTime } from "@/lib/utils";

type HeroListProps = {
  title: string;
  description: string;
};

export const HeroList = ({ title, description }: HeroListProps) => {
  return (
    <section className="bg-background p-4 pt-12 pb-8 sm:p-6 sm:pt-12 sm:pb-8">
      <h1 className="font-lora text-4xl font-semibold sm:text-6xl">{title}</h1>
      <h2 className="font-medium">{description}</h2>
    </section>
  );
};

type HeroDetailProps = { course: TCourse };

const waves = [wave1, wave2, wave3, wave4, wave5, wave6];

export const HeroDetail = ({ course }: HeroDetailProps) => {
  const randomWave = waves[course.id % waves.length];

  const totalDuration = course.syllabus.reduce(
    (accumulator, current) => accumulator + current.duration,
    0,
  );

  const abbreviatedDuration = abbreviateTime(totalDuration, true);

  return (
    <section className="bg-background relative flex flex-col pt-12 pb-16 font-medium">
      <Image
        src={randomWave}
        alt="wave"
        priority
        draggable={false}
        className="w-full pointer-events-none"
      />

      <div className="flex h-full w-full flex-col gap-4 p-4 sm:px-6">
        <div className="flex items-center gap-4">
          <div title="Total lessons" className="flex items-center gap-1">
            <PresentationIcon className="size-6 stroke-neutral-900" />
            <span>{course.syllabus.length} Lessons</span>
          </div>

          <div title="Total duration" className="flex items-center gap-1">
            <ClockIcon className="size-6 stroke-neutral-900" />
            <span>{abbreviatedDuration}</span>
          </div>
        </div>

        <h1 className="font-lora text-6xl font-semibold sm:text-7xl md:text-8xl">
          {course.title}
        </h1>
        <p>{course.description}</p>

        <Button>Start Learning</Button>

        <Link href="#price" className="group flex w-fit items-center">
          Buy this course{" "}
          <ChevronRightIcon className="size-6 stroke-neutral-900 transition-all group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};
