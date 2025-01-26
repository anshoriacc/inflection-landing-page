import readData from "@/data/reads";
import { ArticleItem } from "./article-item";
import Link from "next/link";

export const ReadList = () => {
  return (
    <section className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6">
      <h2 className="font-medium">QUICK READS</h2>

      <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6">
        {readData.map((read, index) => (
          <ArticleItem
            key={index}
            title={read.title}
            category={read.category}
          />
        ))}
      </div>

      <Link href="#" className="ml-auto font-medium">
        Show more
      </Link>
    </section>
  );
};
