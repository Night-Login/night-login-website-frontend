import type { StaticImageData } from "next/image";
import visionIllustration from "@public/assets/images/about/vision.svg";
import missionIllustration from "@public/assets/images/about/mission.svg";
import nwdcIllustration from "@public/assets/images/about/project-1.svg";
import ncscIllustration from "@public/assets/images/about/project-2.svg";
import ndscIllustration from "@public/assets/images/about/project-3.svg";

export type DetailModalKey = "vision" | "mission";

export interface VisionMissionDetail {
  badge: string;
  title: string;
  lead: string;
  points: { label?: string; text: string }[];
}

export interface CommunityItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: StaticImageData;
  imageAlt: string;
  reversed?: boolean;
}

export const ABOUT_INTRO = {
  eyebrow: "BSO DTETI FT UGM",
  heading: "WHO ARE WE?",
  description:
    "Night Login merupakan Badan Semi Otonom (BSO) di DTETI FT UGM yang bergerak di bidang teknologi informasi. BSO ini merupakan wadah bagi mahasiswa DTETI yang memiliki minat di bidang IT untuk mengembangkan kemampuan, kreativitas, inovasi, dan memperluas wawasan terkait bidang-bidang IT.",
};

export const VISION_CONTENT = {
  kicker: "VISION",
  title: "Visi",
  badgeNumber: "01",
  buttonLabel: "Detail Visi",
  image: visionIllustration,
  imageAlt: "Ilustrasi Visi Night Login",
  description:
    "Menjadi wadah pengembangan kemampuan, kreativitas, dan inovasi mahasiswa DTETI FT UGM di bidang teknologi informasi.",
};

export const MISSION_CONTENT = {
  kicker: "MISSION",
  title: "Misi",
  badgeNumber: "02",
  buttonLabel: "Detail Misi",
  image: missionIllustration,
  imageAlt: "Ilustrasi Misi Night Login",
  items: [
    "Menyelenggarakan kegiatan yang berhubungan dengan teknologi informasi.",
    "Membantu mahasiswa DTETI FT UGM dalam mengembangkan kemampuan di bidang teknologi informasi.",
    "Menjadi wadah bagi mahasiswa DTETI FT UGM untuk mengembangkan kreativitas dan inovasi di bidang teknologi informasi.",
    "Membantu mahasiswa DTETI FT UGM dalam memperluas wawasan terkait bidang teknologi informasi.",
  ],
};

export const VISION_MISSION_DETAILS: Record<
  DetailModalKey,
  VisionMissionDetail
> = {
  vision: {
    badge: "VISI NIGHT LOGIN",
    title: "Visi Kami",
    lead: "Menjadi wadah pengembangan kemampuan, kreativitas, dan inovasi mahasiswa DTETI FT UGM di bidang teknologi informasi.",
    points: [
      {
        label: "Kemampuan Teknis",
        text: "Mengasah skill IT yang relevan dengan kebutuhan industri dan riset.",
      },
      {
        label: "Kreativitas & Inovasi",
        text: "Mendorong ide segar mahasiswa DTETI menjadi solusi nyata.",
      },
    ],
  },
  mission: {
    badge: "MISI NIGHT LOGIN",
    title: "Misi Kami",
    lead: "Langkah nyata Night Login dalam mewadahi minat mahasiswa DTETI FT UGM di bidang teknologi informasi:",
    points: MISSION_CONTENT.items.map((text) => ({ text })),
  },
};

export const COMMUNITIES: CommunityItem[] = [
  {
    id: "nwdc",
    title: "NL Web Development Community",
    description:
      "Night Login Web Development Community (NWDC) merupakan komunitas di Night Login yang berfokus pada pengembangan website dari tahap dasar hingga siap diakses secara online. Di NWDC, anggota mempelajari frontend web development (HTML, CSS, JavaScript), backend development (database, server, logika aplikasi), serta proses web deployment.",
    tags: ["Frontend", "Backend", "Web Deployment"],
    image: nwdcIllustration,
    imageAlt: "NL Web Development Community (NWDC)",
  },
  {
    id: "ncsc",
    title: "NL Cyber Security Community",
    description:
      "Night Login Cyber Security Community (NCSC) merupakan komunitas di Night Login yang berfokus pada pembelajaran dasar cyber security dan ethical hacking. Di NCSC, anggota mempelajari basic networking, Linux fundamentals, dasar sistem operasi, konsep keamanan sistem dan kerentanan, serta praktik challenge seperti Capture The Flag (CTF).",
    tags: ["Basic Networking", "Linux & OS", "CTF"],
    image: ncscIllustration,
    imageAlt: "NL Cyber Security Community (NCSC)",
    reversed: true,
  },
  {
    id: "ndsc",
    title: "NL Data Science Community",
    description:
      "Night Login Data Science Community (NDSC) merupakan komunitas di Night Login yang berfokus pada pengembangan keterampilan di bidang data science, machine learning, dan AI. Di NDSC, anggota mempelajari pemrograman Python, analisis dan visualisasi data, matematika dan statistika, hingga membangun model machine learning, deep learning, serta pengenalan NLP dan LLM.",
    tags: ["Python & Data", "Machine Learning", "NLP & LLM"],
    image: ndscIllustration,
    imageAlt: "NL Data Science Community (NDSC)",
  },
];
