import { TExpert } from "@/data/experts";
import Link from "next/link";
import { ExpertItem } from "./expert-item";

type Props = {
  expertList: Array<TExpert>;
};

export const ExpertList = ({ expertList }: Props) => {
  return (
    <section className="flex flex-col gap-4 px-4 py-20 sm:gap-6 sm:px-6">
      <h2>Experts you&apos;ll learn from</h2>

      <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {expertList.slice(0, 6).map(expert => (
          <ExpertItem key={expert.name} expert={expert} />
        ))}
      </div>

      {expertList.length > 6 && (
        <Link href="#" className="ml-auto font-medium">
          Show {expertList.length - 6} more
        </Link>
      )}
    </section>
  );
};
