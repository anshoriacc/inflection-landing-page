import { Tabs } from "@/components/courses/tabs";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <div className="h-[100vh]">
      <Hero
        title="Courses"
        description="Explore 30+ courses and 200+ lessons taught by experts in their field."
      />
      <Tabs />
      <p>lorem ipsum</p>
    </div>
  );
}
