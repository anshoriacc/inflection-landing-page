import topicData from "@/data/topics";
import { TopicItem } from "./topic-item";

export const TopicList = () => {
  return (
    <section className="flex flex-col gap-4 p-4 sm:gap-6 sm:p-6">
      <h2 className="font-medium">EXPLORE TOPICS</h2>

      <div className="grid grid-cols-1 gap-4 sm:gap-6">
        {topicData.map((topic, index) => (
          <TopicItem key={index} data={topic} />
        ))}
      </div>
    </section>
  );
};
