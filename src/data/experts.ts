import { StaticImageData } from "next/image";

import deborah from "@/assets/images/deborah.png";
import ericForman from "@/assets/images/eric-forman.png";
import aliceDomar from "@/assets/images/alice-domar.png";
import eveFeinberg from "@/assets/images/eve-feinberg.png";
import davidAdamson from "@/assets/images/david-adamson.png";
import chantelCross from "@/assets/images/chantel-cross.png";
import christianBecker from "@/assets/images/christian-becker.png";
import williamSchoolcraft from "@/assets/images/william-schoolcraft.png";
import torieComeauxPlowden from "@/assets/images/torie-comeaux-plowden.png";
import michaelEisenberg from "@/assets/images/michael-eisenberg.png";
import jorgeChavarro from "@/assets/images/jorge-chavarro.png";
import valerieBaker from "@/assets/images/valerie-baker.png";
import zevWilliams from "@/assets/images/zev-williams.png";
import jamieGrifo from "@/assets/images/jamie-grifo.png";
import naliniKaul from "@/assets/images/nalini-kaul.png";
import owenDavis from "@/assets/images/owen-davis.png";

export type TExpert = {
  name: string;
  title: string;
  institution: string;
  quote: string;
  photo: StaticImageData;
};

const experts: Array<TExpert> = [
  {
    name: "Dr. Torie Comeaux Plowden",
    title: "Assistant Division Director",
    institution: "Walter Reed Medical Center",
    photo: torieComeauxPlowden,
    quote:
      "Inflection's IVF course is a game-changer. It provides clinicians and patients alike with a clear, step-by-step roadmap for navigating fertility treatments, ensuring everyone feels empowered from the first consultation.",
  },
  {
    name: "Dr. Chantel Cross",
    title: "Associate Director",
    institution: "Johns Hopkins School of Medicine",
    photo: chantelCross,
    quote:
      "This course bridges the gap between cutting-edge research and clinical practice. It's a must for anyone seeking evidence-based insights into modern fertility care.",
  },
  {
    name: "Dr. Christian M. Becker",
    title:
      "Co-Director, Oxford BSE Endometriosis Centre; Associate Professor, Oxford University",
    institution: "Oxford University, United Kingdom",
    photo: christianBecker,
    quote:
      "Inflection's global perspective on fertility challenges—like endometriosis management—makes it indispensable for clinicians working across diverse healthcare systems.",
  },
  {
    name: "Dr. Eric Forman",
    title: "Medical Director",
    institution: "Columbia University Medical Center",
    photo: ericForman,
    quote:
      "The course's focus on real-world decision-making—from ovarian stimulation to embryo transfer—has transformed how our team approaches IVF protocols.",
  },
  {
    name: "Dr. Nalini Kaul (Mahajan)",
    title:
      "Director, Mother & Child Hospital; Scientific Director, Perticity Fertility Clinics",
    institution: "Mother & Child Hospital; Perticity Fertility Clinics",
    photo: naliniKaul,
    quote:
      "A holistic masterpiece. Inflection doesn't just explain the science—it teaches how to tailor treatments to individual patient needs, which is the future of fertility care.",
  },
  {
    name: "Dr. Eve Feinberg",
    title: "Medical Director, REI",
    institution: "Northwestern Medicine",
    photo: eveFeinberg,
    quote:
      "Patients who complete this course walk into their IVF journey informed and confident. It's like having a fertility expert in their pocket.",
  },
  {
    name: "Dr. Alice Domar",
    title: "Executive Director, Domar Center for Mind/Body Health",
    institution: "Boston IVF",
    photo: aliceDomar,
    quote:
      "Inflection uniquely addresses the psychological toll of fertility struggles. It's a vital resource for integrating emotional well-being into treatment plans.",
  },
  {
    name: "Dr. David Adamson",
    title: "Founder and CEO",
    institution: "ARC Fertility",
    photo: davidAdamson,
    quote:
      "For professionals in the fertility field, this course is a goldmine of clinical and operational insights—essential for improving patient outcomes and clinic efficiency.",
  },
  {
    name: "Dr. Deborah Anderson",
    title: "Senior Researcher, Reproductive Biology",
    institution: "Stanford University School of Medicine",
    photo: deborah,
    quote:
      "The depth of research presented here is unparalleled. It's a critical tool for anyone advancing reproductive science.",
  },
  {
    name: "Dr. Jamie Grifo",
    title: "Director, Division of Reproductive Endocrinology",
    institution: "NYU Langone Fertility Center",
    photo: jamieGrifo,
    quote:
      "From PGT-A to lab quality standards, Inflection covers the nuances that define success in modern IVF. Every fellow should take this course.",
  },
  {
    name: "Dr. Jorge Chavarro",
    title: "Professor of Nutrition and Epidemiology",
    institution: "Harvard T.H. Chan School of Public Health",
    photo: jorgeChavarro,
    quote:
      "Finally, a course that highlights lifestyle's role in fertility. The data-driven modules on diet and supplements are groundbreaking.",
  },
  {
    name: "Dr. Michael Eisenberg",
    title: "Director, Male Reproductive Medicine and Surgery",
    institution: "Stanford University Medical Center",
    photo: michaelEisenberg,
    quote:
      "Male factor infertility often gets sidelined—but not here. Inflection's balanced approach ensures all aspects of fertility are addressed.",
  },
  {
    name: "Dr. Owen Davis",
    title: "President, ASRM",
    institution: "Cornell University Reproductive Medicine",
    photo: owenDavis,
    quote:
      "This course sets the standard for continuing education in reproductive medicine. It aligns perfectly with ASRM's mission to advance patient care.",
  },
  {
    name: "Dr. Valerie Baker",
    title: "Division Director, Reproductive Endocrinology",
    institution: "Princeton Fertility Center",
    photo: valerieBaker,
    quote:
      "Inflection keeps clinicians ahead of the curve. Its updates on endometrial receptivity and embryo banking are particularly invaluable.",
  },
  {
    name: "Dr. William Schoolcraft",
    title: "Founder and Medical Director",
    institution: "CCRM Fertility",
    photo: williamSchoolcraft,
    quote:
      "The lab-focused modules alone are worth the investment. This course is a blueprint for achieving excellence in IVF outcomes.",
  },
  {
    name: "Dr. Zev Williams",
    title: "Chief, Division of Reproductive Endocrinology",
    institution: "Columbia University Fertility Center",
    photo: zevWilliams,
    quote:
      "Inflection's comprehensive curriculum is what the fertility community has been missing. It's equally impactful for new graduates and seasoned specialists.",
  },
];

export default experts;
