"use client";

import Image from "next/image";

import { TCourse } from "./type";
import wave1 from "@/assets/wave1.svg";
import wave2 from "@/assets/wave2.svg";
import wave3 from "@/assets/wave3.svg";
import wave4 from "@/assets/wave4.svg";
import wave5 from "@/assets/wave5.svg";
import wave6 from "@/assets/wave6.svg";

type Props = { data: TCourse };

const waves = [wave1, wave2, wave3, wave4, wave5, wave6];

export const CourseItem = ({ data }: Props) => {
  const randomWave = waves[Math.floor(Math.random() * waves.length)];

  return (
    <div className="bg-background relative aspect-[3/4] overflow-hidden rounded-lg p-4 pt-[40%] sm:p-6 sm:pt-[40%]">
      <div className="absolute top-4 right-0 w-[200%] select-none sm:top-6">
        <Image
          src={randomWave}
          alt="wave"
          className="w-full"
          draggable={false}
        />
      </div>

      <div className="relative flex h-full w-full flex-col gap-2">
        <h3 className="font-lora line-clamp-2 text-6xl leading-20 font-semibold">
          {data.title}
        </h3>
        <p className="line-clamp-5">{data.description}</p>
      </div>
    </div>
  );
};
