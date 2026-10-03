export interface AchievementItem {
  id: string;
  title: string;
  category: "Hackathon" | "Certification" | "Competition" | "Academic" | "Technical";
  issuer: string;
  date: string;
  description: string;
  highlight?: string;
  badge?: string;
  link?: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: "hackathon-winner",
    title: "National Level Hackathon Finalist",
    category: "Hackathon",
    issuer: "Tech Innovation League",
    date: "2024",
    description:
      "Selected among top 10 teams nationwide out of 300+ submissions for architecting an AI-assisted voice livelihood system.",
    highlight: "Top 10 Finalist",
    badge: "Finalist",
  },
  {
    id: "ai-vision-buildathon",
    title: "AI & Computer Vision Buildathon — 2nd Place",
    category: "Competition",
    issuer: "University Tech Fest",
    date: "2023",
    description:
      "Engineered real-time facial recognition attendance tracker evaluated on precision, liveness verification, and edge latency.",
    highlight: "Runner-Up",
    badge: "Podium Finish",
  },
  {
    id: "problem-solving-cert",
    title: "Data Structures & Algorithms in C++",
    category: "Certification",
    issuer: "Competitive Programming Initiative",
    date: "2023",
    description:
      "Mastered graph algorithms, dynamic programming, and complexity optimization with 300+ solved algorithmic challenges.",
    highlight: "300+ Problems",
    badge: "Certified",
  },
  {
    id: "fullstack-cert",
    title: "Modern Full-Stack Web Development",
    category: "Certification",
    issuer: "Developer Certification Authority",
    date: "2024",
    description:
      "Comprehensive certification covering React, Next.js, asynchronous Node.js, relational database architecture, and REST API security.",
    highlight: "Full-Stack Specialist",
    badge: "Verified",
  },
  {
    id: "geospatial-showcase",
    title: "Geospatial Innovation Showcase Recognition",
    category: "Technical",
    issuer: "Open Source GIS Forum",
    date: "2024",
    description:
      "Recognized for pioneering hands-free voice control integrations on 3D Cesium globe and OpenLayers terrain models.",
    highlight: "Featured Project",
    badge: "Honor",
  },
];
