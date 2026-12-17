export type ResumeProfile = {
  name: string;
  title: string;
  summary: string;
  location?: string;
  email: string;
  phone?: string;
  handle?: string;
};

export type ResumeSkillGroup = {
  title: string;
  skills: string[];
};

export type ResumeExperience = {
  role: string;
  org: string;
  // Short English label for the home page status pill
  status: string;
  start: string;
  end: string;
  highlights: string[];
};

export type ResumeEducation = {
  school: string;
  degree: string;
  period: string;
  highlights: string[];
};

export const resumeCertifications: string[] = ["IPAS AI 應用規劃師（初級）"];

export const resumeProfile: ResumeProfile = {
  name: "Liao Yizhe",
  title: "Full-stack Developer",
  summary:
    "Full-stack developer with a growing focus on speech AI and LLM applications. I build systems end to end, from web platforms and industry-academia projects to a fully on-device Taiwanese voice assistant, and I care about getting AI out of the demo and into places where people actually use it.",
  email: "liaoyizhe75@gmail.com",
  phone: "+886-908-297-576",
  handle: "Yizhe0407",
};

export const resumeSkills: ResumeSkillGroup[] = [
  {
    title: "Full-stack",
    skills: [
      "TypeScript",
      "C#",
      "React",
      "Next.js",
      "Vue",
      "Express",
      "Fastify",
      "ASP.NET Core",
      "Tailwind CSS",
    ],
  },
  {
    title: "AI / ML",
    skills: ["LLM / RAG", "STT / TTS", "PyTorch"],
  },
  {
    title: "DevOps",
    skills: ["Docker", "Linux", "IIS", "Grafana", "Proxmox"],
  },
];

export const resumeExperience: ResumeExperience[] = [
  {
    role: "軟體工程實習生",
    org: "新加坡商鈦坦科技 Titansoft",
    status: "Software Engineer Intern @ Titansoft",
    start: "2026.07",
    end: "2027.06",
    highlights: [
      "以 Scrum 與團隊協作開發公司內部系統（ASP.NET、Vue），並負責 Issue 排解與日常維運。",
    ],
  },
  {
    role: "網管小組 副組長",
    org: "國立雲林科技大學",
    status: "Network Team Deputy Lead @ YunTech",
    start: "2025.08",
    end: "2026.07",
    highlights: [
      "帶領團隊維護 2000 多名住宿生的宿舍網路，負責斷線排查與設備維護，並主導全宿舍設備汰換。",
      "負責團隊的技術培訓與社課。",
    ],
  },
];

export const resumeEducation: ResumeEducation[] = [
  {
    school: "National Yunlin University of Science and Technology",
    degree: "Computer Science and Information Engineering",
    period: "2023 - 2027",
    highlights: [],
  },
];
