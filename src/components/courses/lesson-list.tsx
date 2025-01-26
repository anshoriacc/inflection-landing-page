import lessonData from "@/data/lessons";
import { ArticleItem } from "./article-item";

export const LessonList = () => {
  return (
    <section className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6">
      <h2 className="font-medium">
        POPULAR LESSONS ({lessonData.length ?? 0})
      </h2>

      <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6">
        {lessonData.map((lesson, index) => (
          <ArticleItem
            key={index}
            title={lesson.title}
            category={lesson.category}
          />
        ))}
      </div>
    </section>
  );
};
