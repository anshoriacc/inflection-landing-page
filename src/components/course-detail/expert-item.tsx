import { TExpert } from "@/data/experts";
import Image from "next/image";
import Link from "next/link";

type Props = { expert: TExpert };
export const ExpertItem = ({ expert }: Props) => {
  return (
    <Link
      href="#"
      className="border-background-alt grid grid-cols-[76px_1fr] gap-2 rounded-xl border p-2 sm:gap-3 sm:p-3">
      <div className="aspect-square overflow-hidden rounded-full">
        <Image src={expert.photo} alt={expert.name} draggable={false} className="w-full h-full"/>
      </div>

      <div className="[&>*]:line-clamp-1">
        <h3 title={expert.name} className="text-lg font-semibold">
          {expert.name}
        </h3>

        <h4 title={expert.title} className="text-neutral-500">{expert.title}</h4>

        <h4 title={expert.institution} className="text-neutral-500">{expert.institution}</h4>
      </div>
    </Link>
  );
};
