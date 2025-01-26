import Link from "next/link";

type Props = {
  title: string;
  category: string;
};

export const ArticleItem = ({ title, category }: Props) => {
  return (
    <Link
      href="#"
      className="bg-background-alt flex flex-col rounded-xl p-4 font-medium">
      <span className="uppercase">{category}</span>
      <h3 className="font-lora font-semibold line-clamp-2 text-3xl leading-10">{title}</h3>
    </Link>
  );
};
