import expertsData, { TExpert } from "./experts";

export type TSyllabus = {
  title: string;
  duration: string;
  topics: Array<string>;
};

export type TCourse = {
  id: number;
  title: string;
  description: string;
  about: string;
  experts: TExpert[];
  views: number;
  category: string;
  slug: string;
  price: number;
  syllabus: Array<TSyllabus>;
};

const courses: Array<TCourse> = [
  {
    id: 1,
    title: "IVF—In Vitro Fertilization",
    description:
      "The most complex fertility treatment, this course will help you do it right the first time",
    about:
      "This course provides a comprehensive overview of In Vitro Fertilization (IVF), covering the entire process from initial consultation to embryo transfer. It includes detailed explanations of the medical procedures involved, potential risks and benefits, and success rates. Participants will learn about the latest advancements in IVF technology and how to prepare both physically and emotionally for the treatment. The course also addresses common concerns and misconceptions, offering practical advice and support for individuals and couples considering IVF.",
    experts: [],
    views: 631000,
    category: "advanced",
    slug: "ivf-in-vitro-fertilization",
    price: 500,
    syllabus: [
      {
        title: "What is IVF?",
        duration: "8 min",
        topics: [
          "Summary of The IVF Process",
          "Why do IVF? Who does it help?",
          "Success Rates: How Often Does IVF Work?",
          "IVF Compared To Other Fertility Treatments",
        ],
      },
      {
        title: "The Steps and Decisions In The IVF Process",
        duration: "14 min",
        topics: [
          "The IVF Timeline & Period",
          "Ovarian Stimulation & Monitoring",
          "Egg Retrieval",
          "Egg Fertilization",
          "Growing Embryos",
          "Chromosomally Normal Embryos",
          "Embryo Transfer Decisions",
          "Pregnancy Testing, Early Pregnancy and Delivery",
        ],
      },
      {
        title: "IVF Success Rates",
        duration: "4 min",
        topics: [
          "Factors Influencing IVF Success Rates",
          "Age and IVF Success",
          "Clinic-Specific Success Rates",
        ],
      },
      {
        title: "Ovarian Stimulation Protocols",
        duration: "44 min",
        topics: [
          "Types of Ovarian Stimulation Protocols",
          "Medications Used in Ovarian Stimulation",
          "Monitoring During Ovarian Stimulation",
          "Risks and Side Effects of Ovarian Stimulation",
        ],
      },
      {
        title: "Conventional Insemination or ICSI",
        duration: "9 min",
        topics: [
          "Differences Between Conventional Insemination and ICSI",
          "When is ICSI Recommended?",
          "Success Rates of ICSI vs. Conventional Insemination",
        ],
      },
      {
        title: "Growing Embryos To Cleavage or Blastocyst Stage",
        duration: "28 min",
        topics: [
          "Cleavage Stage Embryo Development",
          "Blastocyst Stage Embryo Development",
          "Advantages of Blastocyst Transfer",
          "Risks Associated with Extended Embryo Culture",
        ],
      },
      {
        title: "PGT-A and PGS Genetic Screening of Embryos",
        duration: "9 min",
        topics: [
          "What is PGT-A and PGS?",
          "Benefits of Genetic Screening",
          "Limitations and Ethical Considerations",
        ],
      },
      {
        title: "Understanding Embryo Banking",
        duration: "10 min",
        topics: [
          "What is Embryo Banking?",
          "Indications for Embryo Banking",
          "Pros and Cons of Embryo Banking",
        ],
      },
      {
        title: "Which Embryo To Transfer?",
        duration: "12 min",
        topics: [
          "Criteria for Selecting Embryos",
          "Role of Embryo Grading",
          "Single vs. Multiple Embryo Transfer",
        ],
      },
      {
        title: "Transferring Fresh or Frozen Embryos",
        duration: "21 min",
        topics: [
          "Fresh Embryo Transfer Process",
          "Frozen Embryo Transfer Process",
          "Pros and Cons of Fresh vs. Frozen Transfers",
        ],
      },
      {
        title: "How Many Embryos To Transfer At Once",
        duration: "3 min",
        topics: [
          "Risks of Multiple Embryo Transfer",
          "Guidelines for Number of Embryos to Transfer",
        ],
      },
      {
        title: "Endometrial Receptivity Testing",
        duration: "3 min",
        topics: [
          "What is Endometrial Receptivity Testing?",
          "How is it Performed?",
          "Impact on IVF Success",
        ],
      },
      {
        title: "Importance Of The IVF Laboratory",
        duration: "8 min",
        topics: [
          "Role of the IVF Lab in Success",
          "Quality Control in the IVF Lab",
          "Technological Advances in IVF Labs",
        ],
      },
      {
        title: "Risks of IVF",
        duration: "18 min",
        topics: [
          "Physical Risks to the Mother",
          "Risks to the Embryo",
          "Emotional and Psychological Risks",
        ],
      },
      {
        title: "Costs of IVF",
        duration: "3 min",
        topics: [
          "Average Cost of IVF",
          "Factors Affecting IVF Costs",
          "Insurance and Financing Options",
        ],
      },
      {
        title: "After the Embryo Transfer",
        duration: "19 min",
        topics: [
          "Post-Transfer Care and Restrictions",
          "Early Pregnancy Symptoms",
          "Follow-Up Appointments and Monitoring",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Fertility 101",
    description:
      "You took sex ed, but now you need to understand fertility. Data to answer your questions about natural conception and diagnosing what might be wrong.",
    about:
      "Fertility 101 is designed to provide a foundational understanding of human fertility. The course covers the basics of reproductive health, including the menstrual cycle, ovulation, and sperm production. It also addresses common fertility issues and diagnostic methods. Participants will gain insights into lifestyle factors that can impact fertility and learn about natural conception strategies. The course aims to empower individuals with the knowledge needed to make informed decisions about their reproductive health.",
    experts: [],
    views: 19000,
    category: "introductory",
    slug: "fertility-101",
    price: 100,
    syllabus: [
      {
        title: "Introduction to Fertility",
        duration: "10 min",
        topics: [
          "What is Fertility?",
          "Basic Anatomy of the Reproductive System",
          "Key Hormones Involved in Fertility",
        ],
      },
      {
        title: "The Menstrual Cycle",
        duration: "15 min",
        topics: [
          "Phases of the Menstrual Cycle",
          "Hormonal Changes During the Cycle",
          "Tracking Ovulation",
        ],
      },
      {
        title: "Ovulation and Sperm Production",
        duration: "12 min",
        topics: [
          "How Ovulation Works",
          "Sperm Production and Quality",
          "Factors Affecting Egg and Sperm Health",
        ],
      },
      {
        title: "Common Fertility Issues",
        duration: "20 min",
        topics: [
          "Causes of Female Infertility",
          "Causes of Male Infertility",
          "Unexplained Infertility",
        ],
      },
      {
        title: "Diagnostic Methods for Fertility",
        duration: "18 min",
        topics: [
          "Fertility Testing for Women",
          "Fertility Testing for Men",
          "Interpreting Fertility Test Results",
        ],
      },
      {
        title: "Lifestyle Factors and Fertility",
        duration: "25 min",
        topics: [
          "Nutrition and Fertility",
          "Exercise and Reproductive Health",
          "Stress and Its Impact on Fertility",
        ],
      },
      {
        title: "Natural Conception Strategies",
        duration: "15 min",
        topics: [
          "Timing Intercourse for Conception",
          "Optimizing Fertility Naturally",
          "When to Seek Help",
        ],
      },
      {
        title: "Age and Fertility",
        duration: "10 min",
        topics: [
          "How Age Affects Female Fertility",
          "How Age Affects Male Fertility",
          "Fertility Preservation Options",
        ],
      },
      {
        title: "Environmental Factors and Fertility",
        duration: "12 min",
        topics: [
          "Toxins and Fertility",
          "Impact of Lifestyle Choices",
          "Reducing Exposure to Harmful Substances",
        ],
      },
      {
        title: "Emotional and Psychological Aspects of Fertility",
        duration: "14 min",
        topics: [
          "Coping with Fertility Challenges",
          "Impact of Stress on Fertility",
          "Support Systems and Resources",
        ],
      },
      {
        title: "Fertility Treatments Overview",
        duration: "10 min",
        topics: [
          "Introduction to Fertility Treatments",
          "When to Consider Fertility Treatments",
          "Types of Fertility Treatments Available",
        ],
      },
      {
        title: "Planning for Parenthood",
        duration: "8 min",
        topics: [],
      },
    ],
  },
  {
    id: 3,
    title: "Mental Health & Fertility",
    description:
      "Breaking down every important topic relating to mental health & fertility. We cover data around anxiety, depression, and stress as they relate to fertility & fertility outcomes. Studies on relaxation techniques & SSRI antidepressants. Tools for managing relationships with your partner, family, friends, & co-workers.",
    about:
      "This course explores the intricate relationship between mental health and fertility. It delves into how anxiety, depression, and stress can affect fertility outcomes and provides evidence-based strategies for managing these challenges. Participants will learn about the impact of mental health on reproductive health and vice versa. The course includes practical tools for coping with the emotional aspects of fertility treatments and maintaining healthy relationships with partners, family, and friends. It also covers the role of relaxation techniques and medications in supporting mental well-being during the fertility journey.",
    experts: [],
    views: 8000,
    category: "introductory",
    slug: "mental-health-fertility",
    price: 150,
    syllabus: [
      {
        title: "Introduction to Mental Health & Fertility",
        duration: "10 min",
        topics: [
          "Overview of Mental Health",
          "Impact on Fertility",
          "Common Mental Health Issues",
        ],
      },
      {
        title: "Anxiety and Fertility",
        duration: "15 min",
        topics: [
          "How Anxiety Affects Fertility",
          "Managing Anxiety",
          "Relaxation Techniques",
        ],
      },
      {
        title: "Depression and Fertility",
        duration: "12 min",
        topics: [
          "Impact of Depression on Fertility",
          "Treatment Options",
          "Support Systems",
        ],
      },
      {
        title: "Stress Management",
        duration: "20 min",
        topics: [
          "Stress and Fertility",
          "Coping Strategies",
          "Mindfulness Practices",
        ],
      },
      {
        title: "Relationships and Fertility",
        duration: "18 min",
        topics: [
          "Communicating with Your Partner",
          "Support from Family and Friends",
          "Professional Help",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Lifestyle Choices from Diet to Supplements",
    description:
      "Understand how lifestyle choices affect fertility and overall health.",
    about:
      "This course provides an in-depth look at how various lifestyle choices can impact fertility and overall health. It covers topics such as diet, exercise, sleep, and stress management, offering practical advice on how to optimize these factors to support reproductive health. Participants will learn about the role of vitamins, minerals, and supplements in enhancing fertility. The course also addresses the effects of environmental toxins and how to minimize exposure. By the end of the course, individuals will have a comprehensive understanding of how to make informed lifestyle choices to improve their chances of conception.",
    experts: [],
    views: 1100,
    category: "introductory",
    slug: "lifestyle-choices-from-diet-to-supplements",
    price: 120,
    syllabus: [
      {
        title: "Introduction to Lifestyle Choices",
        duration: "10 min",
        topics: [
          "Overview of Lifestyle Factors",
          "Impact on Fertility",
          "Making Informed Choices",
        ],
      },
      {
        title: "Diet and Nutrition",
        duration: "15 min",
        topics: [
          "Healthy Eating for Fertility",
          "Essential Nutrients",
          "Meal Planning",
        ],
      },
      {
        title: "Exercise and Physical Activity",
        duration: "12 min",
        topics: [
          "Benefits of Exercise",
          "Recommended Activities",
          "Balancing Exercise and Rest",
        ],
      },
      {
        title: "Sleep and Fertility",
        duration: "20 min",
        topics: [
          "Importance of Sleep",
          "Improving Sleep Quality",
          "Sleep Disorders",
        ],
      },
      {
        title: "Supplements for Fertility",
        duration: "18 min",
        topics: [
          "Role of Supplements",
          "Common Supplements",
          "Safety and Efficacy",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Ulcer Artificial Insemination",
    description:
      "Detailed guide on artificial insemination procedures and considerations.",
    about:
      "This course offers a thorough guide to artificial insemination (AI) procedures, including intrauterine insemination (IUI) and intracervical insemination (ICI). It covers the step-by-step process, from initial consultation to post-procedure care. Participants will learn about the indications for AI, success rates, and potential risks. The course also addresses the emotional and psychological aspects of undergoing AI, providing support and resources for individuals and couples. Additionally, it includes information on how to choose a sperm donor and the legal considerations involved in the AI process.",
    experts: [],
    views: 80000,
    category: "advanced",
    slug: "ulcer-artificial-insemination",
    price: 400,
    syllabus: [
      {
        title: "Introduction to Artificial Insemination",
        duration: "10 min",
        topics: ["Overview of AI", "Types of AI", "Indications for AI"],
      },
      {
        title: "The AI Process",
        duration: "15 min",
        topics: [
          "Initial Consultation",
          "Preparation Steps",
          "Procedure Details",
        ],
      },
      {
        title: "Success Rates and Risks",
        duration: "12 min",
        topics: [
          "Factors Affecting Success",
          "Potential Risks",
          "Managing Expectations",
        ],
      },
      {
        title: "Emotional and Psychological Aspects",
        duration: "20 min",
        topics: ["Coping with AI", "Support Systems", "Resources for Couples"],
      },
      {
        title: "Choosing a Sperm Donor",
        duration: "18 min",
        topics: [
          "Donor Selection Criteria",
          "Legal Considerations",
          "Ethical Issues",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Egg Freezing",
    description:
      "Comprehensive information on the process and benefits of egg freezing.",
    about:
      "This course provides a detailed overview of the egg freezing process, including the medical procedures involved, potential benefits, and risks. Participants will learn about the ideal candidates for egg freezing and the best time to undergo the procedure. The course covers the latest advancements in egg freezing technology and success rates. It also addresses the emotional and psychological aspects of the decision to freeze eggs, offering support and resources for individuals considering this option. By the end of the course, participants will have a clear understanding of the egg freezing process and its potential impact on future fertility.",
    experts: [],
    views: 13000,
    category: "population-specific",
    slug: "egg-freezing",
    price: 350,
    syllabus: [
      {
        title: "Introduction to Egg Freezing",
        duration: "10 min",
        topics: [
          "Overview of Egg Freezing",
          "Ideal Candidates",
          "Timing Considerations",
        ],
      },
      {
        title: "The Egg Freezing Process",
        duration: "15 min",
        topics: [
          "Medical Procedures",
          "Preparation Steps",
          "Post-Procedure Care",
        ],
      },
      {
        title: "Benefits and Risks",
        duration: "12 min",
        topics: ["Potential Benefits", "Possible Risks", "Success Rates"],
      },
      {
        title: "Emotional and Psychological Aspects",
        duration: "20 min",
        topics: [
          "Coping with the Decision",
          "Support Systems",
          "Resources for Individuals",
        ],
      },
      {
        title: "Latest Advancements",
        duration: "18 min",
        topics: [
          "Technological Innovations",
          "Research Findings",
          "Future Directions",
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Adoption",
    description:
      "Learn about the adoption process and its emotional and legal aspects.",
    about:
      "This course provides a comprehensive guide to the adoption process, covering both domestic and international adoption. Participants will learn about the different types of adoption, including open, closed, and foster care adoption. The course addresses the legal requirements and procedures involved in adopting a child, as well as the emotional and psychological aspects of the adoption journey. It includes practical advice on how to prepare for adoption, build a relationship with the adopted child, and navigate the challenges that may arise. The course also offers resources and support for adoptive parents and families.",
    experts: [],
    views: 7000,
    category: "introductory",
    slug: "adoption",
    price: 200,
    syllabus: [
      {
        title: "Introduction to Adoption",
        duration: "10 min",
        topics: [
          "Overview of Adoption",
          "Types of Adoption",
          "Legal Considerations",
        ],
      },
      {
        title: "The Adoption Process",
        duration: "15 min",
        topics: ["Steps Involved", "Required Documentation", "Home Study"],
      },
      {
        title: "Emotional and Psychological Aspects",
        duration: "12 min",
        topics: [
          "Coping with the Process",
          "Building Relationships",
          "Support Systems",
        ],
      },
      {
        title: "Preparing for Adoption",
        duration: "20 min",
        topics: [
          "Practical Tips",
          "Financial Considerations",
          "Legal Requirements",
        ],
      },
      {
        title: "Post-Adoption Support",
        duration: "18 min",
        topics: [
          "Resources for Adoptive Parents",
          "Building a Support Network",
          "Navigating Challenges",
        ],
      },
    ],
  },
  {
    id: 8,
    title: "Foster Parenting IQ",
    description: "Essential guide for prospective foster parents.",
    about:
      "This course is designed for individuals considering becoming foster parents. It provides an overview of the foster care system, including the roles and responsibilities of foster parents. Participants will learn about the process of becoming a licensed foster parent, the types of children in foster care, and the challenges and rewards of fostering. The course covers important topics such as trauma-informed care, attachment, and supporting the emotional and behavioral needs of foster children. It also includes practical advice on how to work with social workers, birth families, and other professionals involved in the foster care system.",
    experts: [],
    views: 6000,
    category: "introductory",
    slug: "foster-parenting-iq",
    price: 180,
    syllabus: [
      {
        title: "Introduction to Foster Parenting",
        duration: "10 min",
        topics: [
          "Overview of Foster Care",
          "Roles and Responsibilities",
          "Legal Considerations",
        ],
      },
      {
        title: "Becoming a Licensed Foster Parent",
        duration: "15 min",
        topics: ["Licensing Process", "Required Documentation", "Home Study"],
      },
      {
        title: "Supporting Foster Children",
        duration: "12 min",
        topics: [
          "Emotional and Behavioral Needs",
          "Trauma-Informed Care",
          "Building Attachment",
        ],
      },
      {
        title: "Working with Professionals",
        duration: "20 min",
        topics: ["Social Workers", "Birth Families", "Other Professionals"],
      },
      {
        title: "Challenges and Rewards",
        duration: "18 min",
        topics: [
          "Common Challenges",
          "Success Stories",
          "Building a Support Network",
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Workplace Guide to Fertility For Colleagues",
    description: "How to support colleagues undergoing fertility treatments.",
    about:
      "This course is designed to help colleagues and employers understand and support individuals undergoing fertility treatments. It covers the impact of fertility treatments on work performance and emotional well-being. Participants will learn about the legal rights of employees undergoing fertility treatments, including workplace accommodations and leave policies. The course provides practical advice on how to create a supportive work environment, communicate effectively, and offer empathy and understanding. It also addresses common misconceptions and stigma associated with fertility treatments, promoting a culture of inclusivity and support in the workplace.",
    experts: [],
    views: 50000,
    category: "introductory",
    slug: "workplace-guide-to-fertility-for-colleagues",
    price: 220,
    syllabus: [
      {
        title: "Introduction to Workplace Fertility Support",
        duration: "10 min",
        topics: [
          "Overview of Fertility Treatments",
          "Impact on Work Performance",
          "Creating a Supportive Environment",
        ],
      },
      {
        title: "Legal Rights and Accommodations",
        duration: "15 min",
        topics: [
          "Employee Rights",
          "Workplace Accommodations",
          "Leave Policies",
        ],
      },
      {
        title: "Effective Communication",
        duration: "12 min",
        topics: [
          "Communicating with Colleagues",
          "Offering Empathy and Understanding",
          "Addressing Misconceptions",
        ],
      },
      {
        title: "Promoting Inclusivity",
        duration: "20 min",
        topics: [
          "Reducing Stigma",
          "Building a Supportive Culture",
          "Resources for Employers",
        ],
      },
      {
        title: "Support Systems and Resources",
        duration: "18 min",
        topics: [
          "Internal Support Systems",
          "External Resources",
          "Professional Help",
        ],
      },
    ],
  },
  {
    id: 10,
    title: "Managing Fertility Treatment & Wellness",
    description:
      "Strategies for managing wellness during fertility treatments.",
    about:
      "This course offers strategies for maintaining physical and emotional wellness during fertility treatments. It covers topics such as nutrition, exercise, stress management, and self-care practices. Participants will learn about the importance of a balanced lifestyle and how to incorporate wellness routines into their daily lives. The course also addresses the emotional challenges of fertility treatments, providing tools and resources for coping with stress, anxiety, and disappointment. By the end of the course, individuals will have a comprehensive plan for managing their overall well-being while undergoing fertility treatments.",
    experts: [],
    views: 900000,
    category: "advanced",
    slug: "managing-fertility-treatment-wellness",
    price: 450,
    syllabus: [
      {
        title: "Introduction to Wellness During Fertility Treatments",
        duration: "10 min",
        topics: [
          "Overview of Wellness",
          "Importance of Self-Care",
          "Creating a Wellness Plan",
        ],
      },
      {
        title: "Nutrition and Fertility",
        duration: "15 min",
        topics: ["Healthy Eating", "Essential Nutrients", "Meal Planning"],
      },
      {
        title: "Exercise and Physical Activity",
        duration: "12 min",
        topics: [
          "Benefits of Exercise",
          "Recommended Activities",
          "Balancing Exercise and Rest",
        ],
      },
      {
        title: "Stress Management",
        duration: "20 min",
        topics: [
          "Coping with Stress",
          "Relaxation Techniques",
          "Mindfulness Practices",
        ],
      },
      {
        title: "Emotional Well-Being",
        duration: "18 min",
        topics: [
          "Managing Anxiety",
          "Dealing with Disappointment",
          "Seeking Professional Help",
        ],
      },
    ],
  },
  {
    id: 11,
    title: "Fertility on a Budget",
    description:
      "Tips and strategies for managing fertility treatments on a budget.",
    about:
      "This course provides practical tips and strategies for managing the costs of fertility treatments. Participants will learn about the different types of fertility treatments and their associated costs, as well as options for financing and insurance coverage. The course covers cost-saving measures, such as choosing less expensive treatment options, negotiating with providers, and exploring grants and financial assistance programs. It also addresses the emotional and psychological aspects of managing fertility treatments on a budget, offering support and resources for individuals and couples facing financial challenges.",
    experts: [],
    views: 7500,
    category: "introductory",
    slug: "fertility-on-a-budget",
    price: 130,
    syllabus: [
      {
        title: "Introduction to Fertility on a Budget",
        duration: "10 min",
        topics: ["Overview of Costs", "Financial Planning", "Budgeting Tips"],
      },
      {
        title: "Types of Fertility Treatments",
        duration: "15 min",
        topics: [
          "Treatment Options",
          "Associated Costs",
          "Choosing Affordable Options",
        ],
      },
      {
        title: "Financing and Insurance",
        duration: "12 min",
        topics: [
          "Financing Options",
          "Insurance Coverage",
          "Negotiating with Providers",
        ],
      },
      {
        title: "Cost-Saving Measures",
        duration: "20 min",
        topics: [
          "Grants and Financial Assistance",
          "Reducing Treatment Costs",
          "Exploring Alternatives",
        ],
      },
      {
        title: "Emotional and Psychological Aspects",
        duration: "18 min",
        topics: [
          "Coping with Financial Stress",
          "Support Systems",
          "Resources for Couples",
        ],
      },
    ],
  },
  {
    id: 12,
    title: "Acupuncture",
    description: "Explore the role of acupuncture in fertility treatments.",
    about:
      "This course explores the role of acupuncture in supporting fertility and reproductive health. Participants will learn about the principles of Traditional Chinese Medicine (TCM) and how acupuncture can be used to enhance fertility. The course covers the scientific evidence behind acupuncture's effectiveness, including studies on its impact on hormone regulation, blood flow, and stress reduction. It also provides practical advice on how to find a qualified acupuncturist and integrate acupuncture into a comprehensive fertility treatment plan. By the end of the course, individuals will have a clear understanding of how acupuncture can support their fertility journey.",
    experts: [],
    views: 85000,
    category: "population-specific",
    slug: "acupuncture",
    price: 300,
    syllabus: [
      {
        title: "Introduction to Acupuncture",
        duration: "10 min",
        topics: [
          "Overview of Acupuncture",
          "Principles of TCM",
          "Benefits for Fertility",
        ],
      },
      {
        title: "Scientific Evidence",
        duration: "15 min",
        topics: [
          "Research Studies",
          "Hormone Regulation",
          "Blood Flow Improvement",
        ],
      },
      {
        title: "Finding a Qualified Acupuncturist",
        duration: "12 min",
        topics: [
          "Qualifications and Credentials",
          "Choosing the Right Practitioner",
          "Questions to Ask",
        ],
      },
      {
        title: "Integrating Acupuncture into Treatment",
        duration: "20 min",
        topics: [
          "Combining with Other Treatments",
          "Creating a Treatment Plan",
          "Monitoring Progress",
        ],
      },
    ],
  },
  {
    id: 13,
    title: "Low Testosterone in Men",
    description: "Understanding low testosterone and its impact on fertility.",
    about:
      "This course provides a comprehensive overview of low testosterone (low T) in men and its impact on fertility. Participants will learn about the causes and symptoms of low T, as well as its effects on sperm production and overall reproductive health. The course covers diagnostic methods and treatment options, including lifestyle changes, medications, and hormone replacement therapy. It also addresses the emotional and psychological aspects of low T, offering support and resources for men and their partners. By the end of the course, individuals will have a clear understanding of how to manage low T and improve their fertility outcomes.",
    experts: [],
    views: 10000,
    category: "advanced",
    slug: "low-testosterone-in-men",
    price: 250,
    syllabus: [
      {
        title: "Introduction to Low Testosterone",
        duration: "10 min",
        topics: [
          "What is Low Testosterone?",
          "Causes of Low T",
          "Symptoms of Low T",
        ],
      },
      {
        title: "Impact on Fertility",
        duration: "15 min",
        topics: [
          "Effects on Sperm Production",
          "Overall Reproductive Health",
          "Emotional and Psychological Impact",
        ],
      },
      {
        title: "Diagnostic Methods",
        duration: "12 min",
        topics: ["Blood Tests", "Physical Examination", "Medical History"],
      },
      {
        title: "Treatment Options",
        duration: "20 min",
        topics: [
          "Lifestyle Changes",
          "Medications",
          "Hormone Replacement Therapy",
        ],
      },
      {
        title: "Support and Resources",
        duration: "18 min",
        topics: [
          "Coping Strategies",
          "Support for Partners",
          "Resources for Men",
        ],
      },
    ],
  },
  {
    id: 14,
    title: "Diagnosing Fertility Issues & Control Help",
    description:
      "Learn about diagnosing fertility issues and available control methods.",
    about:
      "This course provides an in-depth look at the process of diagnosing fertility issues and the available treatment options. Participants will learn about the common causes of infertility in both men and women, as well as the diagnostic tests used to identify these issues. The course covers various treatment options, including medications, surgical procedures, and assisted reproductive technologies (ART). It also addresses the emotional and psychological aspects of infertility, offering support and resources for individuals and couples. By the end of the course, participants will have a comprehensive understanding of how to diagnose and manage fertility issues.",
    experts: [],
    views: 11000,
    category: "advanced",
    slug: "diagnosing-fertility-issues-control-help",
    price: 280,
    syllabus: [
      {
        title: "Introduction to Fertility Issues",
        duration: "10 min",
        topics: [
          "Overview of Infertility",
          "Common Causes",
          "Impact on Couples",
        ],
      },
      {
        title: "Diagnostic Tests for Women",
        duration: "15 min",
        topics: ["Ovulation Testing", "Hysterosalpingography", "Laparoscopy"],
      },
      {
        title: "Diagnostic Tests for Men",
        duration: "12 min",
        topics: ["Semen Analysis", "Hormone Testing", "Genetic Testing"],
      },
      {
        title: "Treatment Options",
        duration: "20 min",
        topics: [
          "Medications",
          "Surgical Procedures",
          "Assisted Reproductive Technologies (ART)",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with Infertility",
          "Support Groups",
          "Resources for Couples",
        ],
      },
    ],
  },
  {
    id: 15,
    title: "Relationship With Your Partner",
    description:
      "Maintaining a healthy relationship during fertility treatments.",
    about:
      "This course focuses on maintaining a healthy relationship with your partner during fertility treatments. It covers the emotional and psychological challenges that couples may face, including stress, anxiety, and communication issues. Participants will learn practical strategies for supporting each other, managing conflict, and maintaining intimacy. The course also addresses the importance of self-care and seeking professional support when needed. By the end of the course, couples will have the tools and resources to navigate the fertility journey together and strengthen their relationship.",
    experts: [],
    views: 9500,
    category: "introductory",
    slug: "relationship-with-your-partner",
    price: 170,
    syllabus: [
      {
        title: "Introduction to Relationship Challenges",
        duration: "10 min",
        topics: [
          "Common Challenges",
          "Impact on Relationships",
          "Importance of Communication",
        ],
      },
      {
        title: "Effective Communication",
        duration: "15 min",
        topics: [
          "Active Listening",
          "Expressing Feelings",
          "Resolving Conflicts",
        ],
      },
      {
        title: "Emotional Support",
        duration: "12 min",
        topics: [
          "Providing Support",
          "Seeking Support",
          "Building a Support Network",
        ],
      },
      {
        title: "Managing Stress Together",
        duration: "20 min",
        topics: [
          "Stress Management Techniques",
          "Relaxation Exercises",
          "Mindfulness Practices",
        ],
      },
      {
        title: "Keeping Intimacy Alive",
        duration: "18 min",
        topics: [
          "Maintaining Physical Intimacy",
          "Emotional Intimacy",
          "Planning Date Nights",
        ],
      },
    ],
  },
  {
    id: 16,
    title: "Working, Children, Alcohol Impacts On Fertility",
    description: "How work, children, and alcohol affect fertility.",
    about:
      "This course explores the impact of work, children, and alcohol on fertility. Participants will learn about the effects of work-related stress, long hours, and exposure to environmental toxins on reproductive health. The course also covers the challenges of balancing work and family life while trying to conceive. Additionally, it addresses the impact of alcohol consumption on fertility, including the latest research on safe levels of alcohol intake. By the end of the course, individuals will have a clear understanding of how to manage these factors to support their fertility journey.",
    experts: [],
    views: 80000,
    category: "introductory",
    slug: "working-children-alcohol-impacts-on-fertility",
    price: 210,
    syllabus: [
      {
        title: "Introduction to Work and Fertility",
        duration: "10 min",
        topics: ["Work-Related Stress", "Long Hours", "Environmental Toxins"],
      },
      {
        title: "Balancing Work and Family Life",
        duration: "15 min",
        topics: [
          "Challenges of Balancing",
          "Time Management",
          "Support Systems",
        ],
      },
      {
        title: "Impact of Alcohol on Fertility",
        duration: "12 min",
        topics: [
          "Effects of Alcohol",
          "Safe Levels of Intake",
          "Latest Research",
        ],
      },
      {
        title: "Managing Stress",
        duration: "20 min",
        topics: [
          "Stress Management Techniques",
          "Relaxation Exercises",
          "Mindfulness Practices",
        ],
      },
      {
        title: "Practical Tips for Managing Factors",
        duration: "18 min",
        topics: [
          "Healthy Lifestyle Choices",
          "Work-Life Balance",
          "Reducing Alcohol Consumption",
        ],
      },
    ],
  },
  {
    id: 17,
    title: "Research Subject to Support/Recurrence Management",
    description: "Research and management strategies for fertility support.",
    about:
      "This course provides an overview of the latest research and management strategies for supporting fertility and managing recurrence. Participants will learn about the most recent advancements in fertility treatments and technologies, as well as evidence-based practices for improving fertility outcomes. The course covers topics such as genetic testing, personalized medicine, and innovative treatment options. It also addresses the importance of ongoing support and monitoring for individuals undergoing fertility treatments. By the end of the course, participants will have a comprehensive understanding of the current state of fertility research and how to apply these findings to their own fertility journey.",
    experts: [],
    views: 7000,
    category: "advanced",
    slug: "research-subject-to-support-recurrence-management",
    price: 320,
    syllabus: [
      {
        title: "Introduction to Fertility Research",
        duration: "10 min",
        topics: [
          "Overview of Recent Advancements",
          "Importance of Research",
          "Impact on Fertility Outcomes",
        ],
      },
      {
        title: "Genetic Testing",
        duration: "15 min",
        topics: [
          "Types of Genetic Tests",
          "Benefits and Risks",
          "Interpreting Results",
        ],
      },
      {
        title: "Personalized Medicine",
        duration: "12 min",
        topics: [
          "What is Personalized Medicine?",
          "Applications in Fertility",
          "Success Stories",
        ],
      },
      {
        title: "Innovative Treatment Options",
        duration: "20 min",
        topics: [
          "Latest Technologies",
          "Non-Invasive Treatments",
          "Future Directions",
        ],
      },
      {
        title: "Ongoing Support and Monitoring",
        duration: "18 min",
        topics: [
          "Importance of Support",
          "Monitoring Progress",
          "Resources for Patients",
        ],
      },
    ],
  },
  {
    id: 18,
    title: "Treatment Without Legions",
    description:
      "Exploring fertility treatments without surgical interventions.",
    about:
      "This course explores non-surgical fertility treatments and their effectiveness. Participants will learn about various non-invasive options, including medications, lifestyle changes, and assisted reproductive technologies (ART) that do not require surgery. The course covers the benefits and risks of these treatments, as well as their success rates. It also addresses the emotional and psychological aspects of choosing non-surgical options, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of the available non-surgical fertility treatments and how to make informed decisions about their care.",
    experts: [],
    views: 6000,
    category: "advanced",
    slug: "treatment-without-legions",
    price: 270,
    syllabus: [
      {
        title: "Introduction to Non-Surgical Treatments",
        duration: "10 min",
        topics: [
          "Overview of Non-Surgical Options",
          "Benefits and Risks",
          "Success Rates",
        ],
      },
      {
        title: "Medications for Fertility",
        duration: "15 min",
        topics: ["Types of Medications", "How They Work", "Side Effects"],
      },
      {
        title: "Lifestyle Changes",
        duration: "12 min",
        topics: [
          "Diet and Nutrition",
          "Exercise and Physical Activity",
          "Stress Management",
        ],
      },
      {
        title: "Assisted Reproductive Technologies (ART)",
        duration: "20 min",
        topics: [
          "Overview of ART",
          "Non-Invasive Techniques",
          "Success Stories",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with Treatment",
          "Support Systems",
          "Resources for Couples",
        ],
      },
    ],
  },
  {
    id: 19,
    title: "The Prevented Adoption Process",
    description:
      "Understanding the legal and emotional aspects of prevented adoption.",
    about:
      "This course provides a comprehensive guide to the prevented adoption process, covering both the legal and emotional aspects. Participants will learn about the reasons why adoptions may be prevented, including legal challenges and birth parent decisions. The course addresses the emotional impact of a prevented adoption on adoptive parents and offers strategies for coping with grief and disappointment. It also provides practical advice on how to navigate the legal system and advocate for your rights. By the end of the course, individuals will have a clear understanding of the prevented adoption process and how to manage its challenges.",
    experts: [],
    views: 5000,
    category: "introductory",
    slug: "the-prevented-adoption-process",
    price: 160,
    syllabus: [
      {
        title: "Introduction to Prevented Adoption",
        duration: "10 min",
        topics: [
          "Overview of Prevented Adoption",
          "Common Reasons",
          "Impact on Families",
        ],
      },
      {
        title: "Legal Challenges",
        duration: "15 min",
        topics: [
          "Understanding Legal Issues",
          "Navigating the Legal System",
          "Advocating for Your Rights",
        ],
      },
      {
        title: "Birth Parent Decisions",
        duration: "12 min",
        topics: [
          "Reasons for Reversal",
          "Communication with Birth Parents",
          "Legal Recourse",
        ],
      },
      {
        title: "Coping with Grief and Disappointment",
        duration: "20 min",
        topics: [
          "Emotional Impact",
          "Support Systems",
          "Strategies for Coping",
        ],
      },
      {
        title: "Moving Forward",
        duration: "18 min",
        topics: [
          "Next Steps",
          "Exploring Other Options",
          "Resources for Families",
        ],
      },
    ],
  },
  {
    id: 20,
    title: "Endometrial Strength by Testing",
    description: "Testing and improving endometrial strength for fertility.",
    about:
      "This course provides an in-depth look at the importance of endometrial strength for fertility and how to test and improve it. Participants will learn about the role of the endometrium in implantation and pregnancy, as well as the factors that can affect its strength. The course covers various diagnostic tests used to assess endometrial health, including ultrasound and biopsy. It also provides practical advice on how to improve endometrial strength through lifestyle changes, medications, and other treatments. By the end of the course, individuals will have a comprehensive understanding of how to optimize endometrial health to support their fertility journey.",
    experts: [],
    views: 90000,
    category: "advanced",
    slug: "endometrial-strength-by-testing",
    price: 300,
    syllabus: [
      {
        title: "Introduction to Endometrial Health",
        duration: "10 min",
        topics: [
          "Role of the Endometrium",
          "Importance for Fertility",
          "Factors Affecting Strength",
        ],
      },
      {
        title: "Diagnostic Tests",
        duration: "15 min",
        topics: ["Ultrasound", "Biopsy", "Other Diagnostic Methods"],
      },
      {
        title: "Improving Endometrial Strength",
        duration: "12 min",
        topics: ["Lifestyle Changes", "Medications", "Other Treatments"],
      },
      {
        title: "Monitoring Progress",
        duration: "20 min",
        topics: [
          "Regular Check-Ups",
          "Tracking Changes",
          "Adjusting Treatment Plans",
        ],
      },
      {
        title: "Support and Resources",
        duration: "18 min",
        topics: [
          "Emotional Support",
          "Professional Guidance",
          "Resources for Patients",
        ],
      },
    ],
  },
  {
    id: 21,
    title: "Nutrition for Fertility",
    description: "Learn about the role of nutrition in enhancing fertility.",
    about:
      "This course provides a comprehensive overview of the role of nutrition in enhancing fertility. Participants will learn about the essential nutrients needed for reproductive health and how to incorporate them into their diet. The course covers topics such as the impact of diet on hormone levels, the benefits of a balanced diet, and the importance of maintaining a healthy weight. It also addresses the role of supplements and provides practical tips for meal planning. By the end of the course, individuals will have the knowledge and tools to optimize their nutrition for better fertility outcomes.",
    experts: [],
    views: 12000,
    category: "introductory",
    slug: "nutrition-for-fertility",
    price: 220,
    syllabus: [
      {
        title: "Introduction to Nutrition and Fertility",
        duration: "10 min",
        topics: [
          "Overview of Nutrition",
          "Impact on Fertility",
          "Essential Nutrients",
        ],
      },
      {
        title: "Diet and Hormone Levels",
        duration: "15 min",
        topics: ["Balancing Hormones", "Foods to Include", "Foods to Avoid"],
      },
      {
        title: "Benefits of a Balanced Diet",
        duration: "12 min",
        topics: [
          "Nutrient-Rich Foods",
          "Meal Planning",
          "Healthy Eating Habits",
        ],
      },
      {
        title: "Role of Supplements",
        duration: "20 min",
        topics: [
          "Common Supplements",
          "Safety and Efficacy",
          "Choosing the Right Supplements",
        ],
      },
      {
        title: "Maintaining a Healthy Weight",
        duration: "18 min",
        topics: [
          "Impact on Fertility",
          "Weight Management Strategies",
          "Exercise and Physical Activity",
        ],
      },
    ],
  },
  {
    id: 22,
    title: "PCOS and Fertility",
    description: "Understanding PCOS and its impact on fertility.",
    about:
      "This course provides a comprehensive overview of Polycystic Ovary Syndrome (PCOS) and its impact on fertility. Participants will learn about the causes and symptoms of PCOS, as well as its effects on reproductive health. The course covers diagnostic methods and treatment options, including lifestyle changes, medications, and assisted reproductive technologies (ART). It also addresses the emotional and psychological aspects of living with PCOS, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of how to manage PCOS and improve their fertility outcomes.",
    experts: [],
    views: 14000,
    category: "advanced",
    slug: "pcos-and-fertility",
    price: 260,
    syllabus: [
      {
        title: "Introduction to PCOS",
        duration: "10 min",
        topics: ["What is PCOS?", "Causes of PCOS", "Symptoms of PCOS"],
      },
      {
        title: "Impact on Fertility",
        duration: "15 min",
        topics: [
          "Effects on Ovulation",
          "Hormonal Imbalances",
          "Reproductive Health",
        ],
      },
      {
        title: "Diagnostic Methods",
        duration: "12 min",
        topics: ["Medical History", "Physical Examination", "Blood Tests"],
      },
      {
        title: "Treatment Options",
        duration: "20 min",
        topics: [
          "Lifestyle Changes",
          "Medications",
          "Assisted Reproductive Technologies (ART)",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with PCOS",
          "Support Groups",
          "Resources for Individuals",
        ],
      },
    ],
  },
  {
    id: 23,
    title: "Male Fertility",
    description: "Understanding male fertility and how to improve it.",
    about:
      "This course provides a comprehensive overview of male fertility and how to improve it. Participants will learn about the factors that affect male fertility, including lifestyle choices, medical conditions, and environmental factors. The course covers diagnostic methods and treatment options, including lifestyle changes, medications, and assisted reproductive technologies (ART). It also addresses the emotional and psychological aspects of male fertility, offering support and resources for men and their partners. By the end of the course, individuals will have a clear understanding of how to manage and improve male fertility.",
    experts: [],
    views: 13000,
    category: "introductory",
    slug: "male-fertility",
    price: 240,
    syllabus: [
      {
        title: "Introduction to Male Fertility",
        duration: "10 min",
        topics: [
          "Overview of Male Fertility",
          "Factors Affecting Fertility",
          "Importance of Reproductive Health",
        ],
      },
      {
        title: "Lifestyle Choices",
        duration: "15 min",
        topics: [
          "Diet and Nutrition",
          "Exercise and Physical Activity",
          "Avoiding Harmful Substances",
        ],
      },
      {
        title: "Medical Conditions",
        duration: "12 min",
        topics: [
          "Common Conditions",
          "Impact on Fertility",
          "Treatment Options",
        ],
      },
      {
        title: "Diagnostic Methods",
        duration: "20 min",
        topics: ["Semen Analysis", "Hormone Testing", "Genetic Testing"],
      },
      {
        title: "Treatment Options",
        duration: "18 min",
        topics: [
          "Lifestyle Changes",
          "Medications",
          "Assisted Reproductive Technologies (ART)",
        ],
      },
    ],
  },
  {
    id: 24,
    title: "Endometriosis and Fertility",
    description: "Understanding endometriosis and its impact on fertility.",
    about:
      "This course provides a comprehensive overview of endometriosis and its impact on fertility. Participants will learn about the causes and symptoms of endometriosis, as well as its effects on reproductive health. The course covers diagnostic methods and treatment options, including lifestyle changes, medications, and surgical procedures. It also addresses the emotional and psychological aspects of living with endometriosis, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of how to manage endometriosis and improve their fertility outcomes.",
    experts: [],
    views: 15000,
    category: "advanced",
    slug: "endometriosis-and-fertility",
    price: 270,
    syllabus: [
      {
        title: "Introduction to Endometriosis",
        duration: "10 min",
        topics: [
          "What is Endometriosis?",
          "Causes of Endometriosis",
          "Symptoms of Endometriosis",
        ],
      },
      {
        title: "Impact on Fertility",
        duration: "15 min",
        topics: [
          "Effects on Reproductive Health",
          "Hormonal Imbalances",
          "Managing Pain",
        ],
      },
      {
        title: "Diagnostic Methods",
        duration: "12 min",
        topics: ["Medical History", "Physical Examination", "Imaging Tests"],
      },
      {
        title: "Treatment Options",
        duration: "20 min",
        topics: ["Lifestyle Changes", "Medications", "Surgical Procedures"],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with Endometriosis",
          "Support Groups",
          "Resources for Individuals",
        ],
      },
    ],
  },
  {
    id: 25,
    title: "Fertility Preservation",
    description: "Learn about the options for preserving fertility.",
    about:
      "This course provides a comprehensive overview of the options for preserving fertility. Participants will learn about the different methods available, including egg freezing, sperm freezing, and embryo freezing. The course covers the medical procedures involved, potential benefits, and risks. It also addresses the emotional and psychological aspects of fertility preservation, offering support and resources for individuals considering this option. By the end of the course, participants will have a clear understanding of the fertility preservation process and its potential impact on future fertility.",
    experts: [],
    views: 16000,
    category: "advanced",
    slug: "fertility-preservation",
    price: 300,
    syllabus: [
      {
        title: "Introduction to Fertility Preservation",
        duration: "10 min",
        topics: [
          "Overview of Fertility Preservation",
          "Reasons for Preservation",
          "Timing Considerations",
        ],
      },
      {
        title: "Egg Freezing",
        duration: "15 min",
        topics: [
          "Medical Procedures",
          "Preparation Steps",
          "Post-Procedure Care",
        ],
      },
      {
        title: "Sperm Freezing",
        duration: "12 min",
        topics: ["Collection Process", "Storage Methods", "Success Rates"],
      },
      {
        title: "Embryo Freezing",
        duration: "20 min",
        topics: [
          "Fertilization Process",
          "Freezing Techniques",
          "Thawing and Transfer",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with the Decision",
          "Support Systems",
          "Resources for Individuals",
        ],
      },
    ],
  },
  {
    id: 26,
    title: "Surrogacy",
    description: "Comprehensive guide to the surrogacy process.",
    about:
      "This course provides a detailed overview of the surrogacy process, including the legal, medical, and emotional aspects. Participants will learn about the different types of surrogacy, the steps involved, and the roles and responsibilities of all parties. The course covers the selection of a surrogate, the medical procedures involved, and the legal considerations. It also addresses the emotional and psychological aspects of surrogacy, offering support and resources for intended parents and surrogates. By the end of the course, individuals will have a clear understanding of the surrogacy process and how to navigate it successfully.",
    experts: [],
    views: 17000,
    category: "advanced",
    slug: "surrogacy",
    price: 350,
    syllabus: [
      {
        title: "Introduction to Surrogacy",
        duration: "10 min",
        topics: [
          "Overview of Surrogacy",
          "Types of Surrogacy",
          "Roles and Responsibilities",
        ],
      },
      {
        title: "Selecting a Surrogate",
        duration: "15 min",
        topics: [
          "Criteria for Selection",
          "Matching Process",
          "Legal Considerations",
        ],
      },
      {
        title: "Medical Procedures",
        duration: "12 min",
        topics: ["Preparation Steps", "Embryo Transfer", "Monitoring and Care"],
      },
      {
        title: "Legal Aspects",
        duration: "20 min",
        topics: [
          "Contracts and Agreements",
          "Parental Rights",
          "Navigating Legal Challenges",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with the Process",
          "Support for Intended Parents",
          "Support for Surrogates",
        ],
      },
    ],
  },
  {
    id: 27,
    title: "Genetic Counseling",
    description: "Understanding the role of genetic counseling in fertility.",
    about:
      "This course provides an overview of genetic counseling and its importance in fertility treatments. Participants will learn about the role of genetic counselors, the types of genetic tests available, and how genetic information can impact fertility decisions. The course covers the process of genetic counseling, including risk assessment, testing options, and interpreting results. It also addresses the emotional and ethical considerations of genetic testing, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of how genetic counseling can support their fertility journey.",
    experts: [],
    views: 14000,
    category: "advanced",
    slug: "genetic-counseling",
    price: 280,
    syllabus: [
      {
        title: "Introduction to Genetic Counseling",
        duration: "10 min",
        topics: [
          "Role of Genetic Counselors",
          "Importance in Fertility",
          "Types of Genetic Tests",
        ],
      },
      {
        title: "The Genetic Counseling Process",
        duration: "15 min",
        topics: ["Risk Assessment", "Testing Options", "Interpreting Results"],
      },
      {
        title: "Impact on Fertility Decisions",
        duration: "12 min",
        topics: [
          "Using Genetic Information",
          "Making Informed Choices",
          "Case Studies",
        ],
      },
      {
        title: "Emotional and Ethical Considerations",
        duration: "20 min",
        topics: ["Coping with Results", "Ethical Dilemmas", "Support Systems"],
      },
      {
        title: "Resources and Support",
        duration: "18 min",
        topics: [
          "Finding a Genetic Counselor",
          "Support Groups",
          "Educational Resources",
        ],
      },
    ],
  },
  {
    id: 28,
    title: "Fertility and Aging",
    description: "Exploring the impact of aging on fertility.",
    about:
      "This course provides a comprehensive overview of how aging affects fertility in both men and women. Participants will learn about the biological changes that occur with age and how these changes impact reproductive health. The course covers the latest research on age-related fertility decline, as well as strategies for preserving fertility and optimizing reproductive outcomes. It also addresses the emotional and psychological aspects of dealing with age-related fertility challenges, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of the impact of aging on fertility and how to manage it.",
    experts: [],
    views: 15000,
    category: "advanced",
    slug: "fertility-and-aging",
    price: 300,
    syllabus: [
      {
        title: "Introduction to Fertility and Aging",
        duration: "10 min",
        topics: [
          "Biological Changes with Age",
          "Impact on Reproductive Health",
          "Latest Research",
        ],
      },
      {
        title: "Age-Related Fertility Decline",
        duration: "15 min",
        topics: [
          "Factors Contributing to Decline",
          "Differences in Men and Women",
          "Case Studies",
        ],
      },
      {
        title: "Preserving Fertility",
        duration: "12 min",
        topics: [
          "Egg Freezing",
          "Sperm Freezing",
          "Other Preservation Methods",
        ],
      },
      {
        title: "Optimizing Reproductive Outcomes",
        duration: "20 min",
        topics: [
          "Lifestyle Changes",
          "Medical Interventions",
          "Assisted Reproductive Technologies (ART)",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "18 min",
        topics: [
          "Coping with Age-Related Challenges",
          "Support Systems",
          "Resources for Individuals and Couples",
        ],
      },
    ],
  },
  {
    id: 29,
    title: "Fertility and Chronic Illness",
    description: "Managing fertility with chronic illnesses.",
    about:
      "This course provides an in-depth look at how chronic illnesses can impact fertility and how to manage these challenges. Participants will learn about the effects of various chronic conditions on reproductive health and the available treatment options. The course covers strategies for managing chronic illnesses while trying to conceive, including lifestyle changes, medications, and assisted reproductive technologies (ART). It also addresses the emotional and psychological aspects of dealing with chronic illness and fertility, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of how to manage fertility with chronic illnesses.",
    experts: [],
    views: 13000,
    category: "advanced",
    slug: "fertility-and-chronic-illness",
    price: 290,
    syllabus: [
      {
        title: "Introduction to Chronic Illness and Fertility",
        duration: "10 min",
        topics: [
          "Overview of Chronic Illnesses",
          "Impact on Reproductive Health",
          "Common Conditions",
        ],
      },
      {
        title: "Managing Chronic Illnesses",
        duration: "15 min",
        topics: ["Lifestyle Changes", "Medications", "Medical Interventions"],
      },
      {
        title: "Treatment Options",
        duration: "12 min",
        topics: [
          "Assisted Reproductive Technologies (ART)",
          "Non-Invasive Treatments",
          "Success Stories",
        ],
      },
      {
        title: "Emotional and Psychological Support",
        duration: "20 min",
        topics: [
          "Coping with Chronic Illness",
          "Support Systems",
          "Resources for Individuals and Couples",
        ],
      },
      {
        title: "Case Studies and Research",
        duration: "18 min",
        topics: ["Real-Life Examples", "Latest Research", "Future Directions"],
      },
    ],
  },
  {
    id: 30,
    title: "Fertility and Environmental Factors",
    description:
      "Understanding the impact of environmental factors on fertility.",
    about:
      "This course explores the impact of environmental factors on fertility and reproductive health. Participants will learn about the various environmental toxins and pollutants that can affect fertility, as well as strategies for reducing exposure. The course covers the latest research on the impact of environmental factors on reproductive health, including studies on air quality, water quality, and chemical exposure. It also provides practical advice on how to create a healthier environment to support fertility. By the end of the course, individuals will have a clear understanding of how environmental factors can impact fertility and how to mitigate these risks.",
    experts: [],
    views: 12000,
    category: "advanced",
    slug: "fertility-and-environmental-factors",
    price: 270,
    syllabus: [
      {
        title: "Introduction to Environmental Factors",
        duration: "10 min",
        topics: [
          "Overview of Environmental Toxins",
          "Impact on Reproductive Health",
          "Latest Research",
        ],
      },
      {
        title: "Air Quality and Fertility",
        duration: "15 min",
        topics: [
          "Impact of Air Pollution",
          "Reducing Exposure",
          "Case Studies",
        ],
      },
      {
        title: "Water Quality and Fertility",
        duration: "12 min",
        topics: [
          "Contaminants in Water",
          "Filtration Methods",
          "Impact on Reproductive Health",
        ],
      },
      {
        title: "Chemical Exposure",
        duration: "20 min",
        topics: [
          "Common Chemicals",
          "Reducing Exposure",
          "Creating a Healthier Environment",
        ],
      },
      {
        title: "Practical Tips for Reducing Exposure",
        duration: "18 min",
        topics: [
          "Healthy Lifestyle Choices",
          "Environmental Changes",
          "Resources for Support",
        ],
      },
    ],
  },
  {
    id: 31,
    title: "Fertility and Mental Health",
    description:
      "Exploring the connection between mental health and fertility.",
    about:
      "This course explores the intricate connection between mental health and fertility. Participants will learn about the impact of mental health conditions such as anxiety, depression, and stress on fertility and reproductive health. The course covers evidence-based strategies for managing mental health challenges while trying to conceive, including therapy, medication, and lifestyle changes. It also addresses the emotional and psychological aspects of fertility treatments, offering support and resources for individuals and couples. By the end of the course, participants will have a clear understanding of how to manage mental health to support their fertility journey.",
    experts: [],
    views: 11000,
    category: "introductory",
    slug: "fertility-and-mental-health",
    price: 250,
    syllabus: [
      {
        title: "Introduction to Mental Health and Fertility",
        duration: "10 min",
        topics: [
          "Overview of Mental Health",
          "Impact on Reproductive Health",
          "Common Conditions",
        ],
      },
      {
        title: "Managing Anxiety and Depression",
        duration: "15 min",
        topics: ["Therapy Options", "Medication", "Lifestyle Changes"],
      },
      {
        title: "Stress and Fertility",
        duration: "12 min",
        topics: [
          "Impact of Stress",
          "Stress Management Techniques",
          "Mindfulness Practices",
        ],
      },
      {
        title: "Emotional Support During Fertility Treatments",
        duration: "20 min",
        topics: [
          "Coping with Treatments",
          "Support Systems",
          "Resources for Individuals and Couples",
        ],
      },
      {
        title: "Building Resilience",
        duration: "18 min",
        topics: [
          "Developing Coping Skills",
          "Maintaining a Positive Outlook",
          "Seeking Professional Help",
        ],
      },
    ],
  },
  {
    id: 32,
    title: "Fertility and Nutrition",
    description: "The role of nutrition in supporting fertility.",
    about:
      "This course provides a comprehensive overview of the role of nutrition in supporting fertility and reproductive health. Participants will learn about the essential nutrients needed for fertility, how to create a balanced diet, and the impact of diet on hormone levels. The course covers the latest research on fertility-boosting foods, supplements, and dietary patterns. It also provides practical tips for meal planning and making healthy food choices. By the end of the course, individuals will have the knowledge and tools to optimize their nutrition for better fertility outcomes.",
    experts: [],
    views: 10000,
    category: "introductory",
    slug: "fertility-and-nutrition",
    price: 230,
    syllabus: [
      {
        title: "Introduction to Nutrition and Fertility",
        duration: "10 min",
        topics: [
          "Overview of Nutrition",
          "Impact on Reproductive Health",
          "Essential Nutrients",
        ],
      },
      {
        title: "Fertility-Boosting Foods",
        duration: "15 min",
        topics: ["Foods to Include", "Foods to Avoid", "Meal Planning Tips"],
      },
      {
        title: "Supplements for Fertility",
        duration: "12 min",
        topics: [
          "Common Supplements",
          "Safety and Efficacy",
          "Choosing the Right Supplements",
        ],
      },
      {
        title: "Dietary Patterns and Fertility",
        duration: "20 min",
        topics: [
          "Mediterranean Diet",
          "Plant-Based Diet",
          "Other Dietary Patterns",
        ],
      },
      {
        title: "Practical Tips for Healthy Eating",
        duration: "18 min",
        topics: [
          "Creating a Balanced Diet",
          "Healthy Eating Habits",
          "Resources for Support",
        ],
      },
    ],
  },
  {
    id: 33,
    title: "Fertility and Exercise",
    description: "The impact of exercise on fertility and reproductive health.",
    about:
      "This course explores the impact of exercise on fertility and reproductive health. Participants will learn about the benefits of regular physical activity, the types of exercises that are most beneficial for fertility, and how to create a balanced exercise routine. The course covers the latest research on the impact of exercise on hormone levels, ovulation, and sperm quality. It also provides practical advice on how to incorporate exercise into a fertility-friendly lifestyle. By the end of the course, individuals will have a clear understanding of how to use exercise to support their fertility journey.",
    experts: [],
    views: 9000,
    category: "introductory",
    slug: "fertility-and-exercise",
    price: 220,
    syllabus: [
      {
        title: "Introduction to Exercise and Fertility",
        duration: "10 min",
        topics: [
          "Overview of Physical Activity",
          "Impact on Reproductive Health",
          "Benefits of Exercise",
        ],
      },
      {
        title: "Types of Exercises for Fertility",
        duration: "15 min",
        topics: [
          "Cardiovascular Exercise",
          "Strength Training",
          "Flexibility and Balance",
        ],
      },
      {
        title: "Creating a Balanced Exercise Routine",
        duration: "12 min",
        topics: [
          "Exercise Frequency",
          "Intensity and Duration",
          "Rest and Recovery",
        ],
      },
      {
        title: "Impact of Exercise on Hormones",
        duration: "20 min",
        topics: [
          "Hormone Regulation",
          "Ovulation and Sperm Quality",
          "Latest Research",
        ],
      },
      {
        title: "Practical Tips for Incorporating Exercise",
        duration: "18 min",
        topics: [
          "Starting an Exercise Program",
          "Staying Motivated",
          "Resources for Support",
        ],
      },
    ],
  },
  {
    id: 34,
    title: "Fertility and Sleep",
    description:
      "The role of sleep in supporting fertility and reproductive health.",
    about:
      "This course provides an in-depth look at the role of sleep in supporting fertility and reproductive health. Participants will learn about the impact of sleep on hormone levels, ovulation, and sperm quality. The course covers the latest research on sleep and fertility, as well as practical tips for improving sleep quality. It also addresses common sleep disorders and their impact on fertility, offering strategies for managing these conditions. By the end of the course, individuals will have a clear understanding of how to optimize their sleep to support their fertility journey.",
    experts: [],
    views: 8000,
    category: "introductory",
    slug: "fertility-and-sleep",
    price: 210,
    syllabus: [
      {
        title: "Introduction to Sleep and Fertility",
        duration: "10 min",
        topics: [
          "Overview of Sleep",
          "Impact on Reproductive Health",
          "Latest Research",
        ],
      },
      {
        title: "Impact of Sleep on Hormones",
        duration: "15 min",
        topics: [
          "Hormone Regulation",
          "Ovulation and Sperm Quality",
          "Case Studies",
        ],
      },
      {
        title: "Improving Sleep Quality",
        duration: "12 min",
        topics: [
          "Sleep Hygiene",
          "Creating a Sleep-Friendly Environment",
          "Relaxation Techniques",
        ],
      },
      {
        title: "Managing Sleep Disorders",
        duration: "20 min",
        topics: [
          "Common Sleep Disorders",
          "Impact on Fertility",
          "Treatment Options",
        ],
      },
      {
        title: "Practical Tips for Better Sleep",
        duration: "18 min",
        topics: [
          "Healthy Sleep Habits",
          "Lifestyle Changes",
          "Resources for Support",
        ],
      },
    ],
  },
];

const updatedCourseList = courses.map(course => ({
  ...course,
  experts: expertsData
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.floor(Math.random() * 16) + 1),
}));

export default updatedCourseList;
