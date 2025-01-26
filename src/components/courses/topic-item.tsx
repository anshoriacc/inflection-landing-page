import { EyeIcon } from "@/assets/icons/eye";
import { TTopic } from "@/data/topics";
import { abbreviateNumber } from "@/lib/utils";
import Link from "next/link";

type Props = {
  data: TTopic;
};
export const TopicItem = ({ data }: Props) => {
  const views = abbreviateNumber(data.views);

  return (
    <Link
      href="#"
      className="group -ml-8 grid grid-cols-[6rem_auto_1fr] items-center gap-3 transition-transform duration-300 hover:translate-x-4 lg:-ml-12 lg:grid-cols-[10rem_auto_1fr] lg:hover:translate-x-6">
      <div className="flex items-center">
        <div className="bg-accent h-1 w-12 lg:w-20" />
        <div className="bg-accent size-12 rounded-full lg:size-20" />
      </div>
      <h3 className="font-lora line-clamp-2 text-4xl leading-12 font-semibold lg:text-6xl lg:leading-20">
        {data.name}
      </h3>
      <div className="flex items-center gap-1">
        <EyeIcon className="size-6 stroke-neutral-900" />
        <span>{views}</span>
      </div>
    </Link>
  );
};
