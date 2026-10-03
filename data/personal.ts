export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "twitter" | "instagram" | "mail";
  username: string;
}

export interface StatItem {
  value: string;
  label: string;
  sublabel?: string;
}

export const personalData = {
  name: "Debajyoti Das",
  role: "CSE Student | Full-Stack Developer | AI Enthusiast",
  headline: "Building Ideas into Impact",
  bio: "I build real-world digital solutions using modern web technologies, artificial intelligence, and problem-solving. Passionate about creating impactful tech for people and exploring the intersection of AI, geospatial systems, and full-stack development.",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Computer Science & Engineering",
    period: "2022 - 2026",
    status: "Undergraduate Student",
    highlights: [
      "Specialization in Intelligent Systems & Full-Stack Architectures",
      "Active participant in national hackathons & coding competitions",
      "Core focus on Generative AI, Computer Vision & Distributed Systems",
    ],
  },
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/CoderDebajyoti",
      icon: "github",
      username: "CoderDebajyoti",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/debajyoti-das",
      icon: "linkedin",
      username: "debajyoti-das",
    },
    {
      name: "X (Twitter)",
      url: "https://twitter.com",
      icon: "twitter",
      username: "@debajyoti_dev",
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      icon: "instagram",
      username: "@debajyoti.tech",
    },
  ] as SocialLink[],
  email: "debajyotidas.cse@gmail.com",
  location: "India",
  status: "Available for internships & collaborations",
  stats: [
    {
      value: "10+",
      label: "Projects",
      sublabel: "Completed & Deployed",
    },
    {
      value: "5+",
      label: "Hackathons",
      sublabel: "Finalist & Winner",
    },
    {
      value: "CSE",
      label: "Engineering",
      sublabel: "Computer Science",
    },
    {
      value: "Always",
      label: "Learning",
      sublabel: "AI & Full-Stack",
    },
  ] as StatItem[],
  resumeUrl: "#resume",
};
