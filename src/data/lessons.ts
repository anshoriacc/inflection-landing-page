export type TLesson = {
  title: string;
  category: string;
};

const lessons: Array<TLesson> = [
  {
    title: "The Steps and Decisions In The IVF Process",
    category: "IVF - In Vitro Fertilization",
  },
  {
    title: "Diagnosing Fertility Issues & Getting Help",
    category: "Fertility 101",
  },
  {
    title: "Relationship With Your Partner",
    category: "Mental Health & Fertility",
  },
  {
    title: "Smoking, Caffeine, Alcohol: Impacts On Fertility",
    category: "Lifestyle Choice, From Diet To Supplements",
  },
  {
    title: "How Well IUI Works By Patient Type",
    category: 'IUI or "Artificial Insemination"',
  },
  {
    title: "Natural vs. Medical vs. Surgical Miscarriage Management?",
    category: "Miscarriage",
  },
  {
    title: "Does Egg Freezing Work?",
    category: "Egg Freezing",
  },
  {
    title: "What to Say & Not Say",
    category: "Workplace Guide To Fertility: For Colleagues",
  },
  {
    title: "Treatment & Work Logistics",
    category: "Managing Fertility Treatment & Work",
  },
  {
    title: "The Domestic Adoption Process",
    category: "Adoption",
  },
];

export default lessons;
