import Link from "next/link";
import { TLesson } from "@/data/lessons";

type Props = {
  article: TLesson;
};

export const ArticleItem = ({ article }: Props) => {
  return (
    <div className="relative">
      <Link
        href="#"
        className="bg-background-alt flex h-full flex-col rounded-xl p-4 font-medium transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-2">
        <span className="uppercase">{article.category}</span>
        <h3 className="font-lora line-clamp-2 text-3xl leading-10 font-semibold">
          {article.title}
        </h3>
      </Link>

      <div className="bg-accent absolute top-0 left-0 -z-10 h-full w-full rounded-xl" />
    </div>
  );
};
