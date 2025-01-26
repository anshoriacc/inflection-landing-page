import expertsData, { TExpert } from "./experts";

export type TCourse = {
  id: number;
  title: string;
  description: string;
  experts: TExpert[];
  views: number;
  category: string;
  slug: string;
};

const courses: Array<TCourse> = [
  {
    id: 1,
    title: "IVF—In Vitro Fertilization",
    description:
      "The most complex fertility treatment, this course will help you do it right the first time",
    experts: [],
    views: 631000,
    category: "advanced",
    slug: "ivf-in-vitro-fertilization",
  },
  {
    id: 2,
    title: "Fertility 101",
    description:
      "You took sex ed, but now you need to understand fertility. Data to answer your questions about natural conception and diagnosing what might be wrong.",
    experts: [],
    views: 19000,
    category: "introductory",
    slug: "fertility-101",
  },
  {
    id: 3,
    title: "Mental Health & Fertility",
    description:
      "Breaking down every important topic relating to mental health & fertility. We cover data around anxiety, depression, and stress as they relate to fertility & fertility outcomes. Studies on relaxation techniques & SSRI antidepressants. Tools for managing relationships with your partner, family, friends, & co-workers.",
    experts: [],
    views: 8000,
    category: "introductory",
    slug: "mental-health-fertility",
  },
  {
    id: 4,
    title: "Lifestyle Choices from Diet to Supplements",
    description:
      "Understand how lifestyle choices affect fertility and overall health.",
    experts: [],
    views: 1100,
    category: "introductory",
    slug: "lifestyle-choices-from-diet-to-supplements",
  },
  {
    id: 5,
    title: "Ulcer Artificial Insemination",
    description:
      "Detailed guide on artificial insemination procedures and considerations.",
    experts: [],
    views: 80000,
    category: "advanced",
    slug: "ulcer-artificial-insemination",
  },
  {
    id: 6,
    title: "Egg Freezing",
    description:
      "Comprehensive information on the process and benefits of egg freezing.",
    experts: [],
    views: 13000,
    category: "population-specific",
    slug: "egg-freezing",
  },
  {
    id: 7,
    title: "Adoption",
    description:
      "Learn about the adoption process and its emotional and legal aspects.",
    experts: [],
    views: 7000,
    category: "introductory",
    slug: "adoption",
  },
  {
    id: 8,
    title: "Foster Parenting IQ",
    description: "Essential guide for prospective foster parents.",
    experts: [],
    views: 6000,
    category: "introductory",
    slug: "foster-parenting-iq",
  },
  {
    id: 9,
    title: "Workplace Guide to Fertility For Colleagues",
    description: "How to support colleagues undergoing fertility treatments.",
    experts: [],
    views: 50000,
    category: "introductory",
    slug: "workplace-guide-to-fertility-for-colleagues",
  },
  {
    id: 10,
    title: "Managing Fertility Treatment & Wellness",
    description:
      "Strategies for managing wellness during fertility treatments.",
    experts: [],
    views: 900000,
    category: "advanced",
    slug: "managing-fertility-treatment-wellness",
  },
  {
    id: 11,
    title: "Fertility on a Budget",
    description:
      "Tips and strategies for managing fertility treatments on a budget.",
    experts: [],
    views: 7500,
    category: "introductory",
    slug: "fertility-on-a-budget",
  },
  {
    id: 12,
    title: "Acupuncture",
    description: "Explore the role of acupuncture in fertility treatments.",
    experts: [],
    views: 85000,
    category: "population-specific",
    slug: "acupuncture",
  },
  {
    id: 13,
    title: "Low Testosterone in Men",
    description: "Understanding low testosterone and its impact on fertility.",
    experts: [],
    views: 10000,
    category: "advanced",
    slug: "low-testosterone-in-men",
  },
  {
    id: 14,
    title: "Diagnosing Fertility Issues & Control Help",
    description:
      "Learn about diagnosing fertility issues and available control methods.",
    experts: [],
    views: 11000,
    category: "advanced",
    slug: "diagnosing-fertility-issues-control-help",
  },
  {
    id: 15,
    title: "Relationship With Your Partner",
    description:
      "Maintaining a healthy relationship during fertility treatments.",
    experts: [],
    views: 9500,
    category: "introductory",
    slug: "relationship-with-your-partner",
  },
  {
    id: 16,
    title: "Working, Children, Alcohol Impacts On Fertility",
    description: "How work, children, and alcohol affect fertility.",
    experts: [],
    views: 80000,
    category: "introductory",
    slug: "working-children-alcohol-impacts-on-fertility",
  },
  {
    id: 17,
    title: "Research Subject to Support/Recurrence Management",
    description: "Research and management strategies for fertility support.",
    experts: [],
    views: 7000,
    category: "advanced",
    slug: "research-subject-to-support-recurrence-management",
  },
  {
    id: 18,
    title: "Treatment Without Legions",
    description:
      "Exploring fertility treatments without surgical interventions.",
    experts: [],
    views: 6000,
    category: "advanced",
    slug: "treatment-without-legions",
  },
  {
    id: 19,
    title: "The Prevented Adoption Process",
    description:
      "Understanding the legal and emotional aspects of prevented adoption.",
    experts: [],
    views: 5000,
    category: "introductory",
    slug: "the-prevented-adoption-process",
  },
  {
    id: 20,
    title: "Endometrial Strength by Testing",
    description: "Testing and improving endometrial strength for fertility.",
    experts: [],
    views: 90000,
    category: "advanced",
    slug: "endometrial-strength-by-testing",
  },
];

const updatedCourseList = courses.map(course => ({
  ...course,
  experts: expertsData
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.floor(Math.random() * 17)),
}));

export default updatedCourseList;
