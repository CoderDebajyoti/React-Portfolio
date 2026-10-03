export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship" | "Leadership" | "Project Lead" | "Open Source";
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "tech-lead-hackathons",
    role: "Project Lead & Full-Stack Developer",
    organization: "Hackathon Innovation Teams",
    type: "Leadership",
    period: "2023 - Present",
    location: "Kolkata, India",
    description:
      "Led cross-functional student engineering squads to architect, prototype, and pitch full-stack AI and geospatial solutions under intense 24 to 36-hour sprint constraints.",
    responsibilities: [
      "Guided system architecture design across React frontend, FastAPI backend services, and geospatial GIS components",
      "Streamlined rapid team prototyping workflows, Git branch strategies, and live deployment on Vercel/Render",
      "Presented live technical demonstrations to judging panels, achieving top placements across multiple events",
    ],
    skills: ["Full-Stack Architecture", "Team Leadership", "FastAPI", "React", "Rapid Prototyping"],
  },
  {
    id: "software-intern-placeholder",
    role: "Software Engineering Intern",
    organization: "Technology Solutions & Labs",
    type: "Internship",
    period: "Summer 2024",
    location: "Remote / Hybrid",
    description:
      "Contributed to frontend feature development, responsive component libraries, and API integration for client-facing web dashboards.",
    responsibilities: [
      "Implemented modular React and TypeScript components adhering to accessibility and design system specifications",
      "Collaborated on optimizing state management and reducing re-render latency across data-intensive screens",
      "Integrated RESTful API endpoints and structured comprehensive test coverage for core workflows",
    ],
    skills: ["React", "TypeScript", "REST APIs", "Tailwind CSS", "Git"],
  },
  {
    id: "open-source-contributor",
    role: "Open Source Contributor & Developer",
    organization: "Developer Community",
    type: "Open Source",
    period: "2023 - Present",
    location: "Global / GitHub",
    description:
      "Actively crafting open-source developer tools, educational utilities, and modern web templates for the community.",
    responsibilities: [
      "Maintained public repositories featuring computer vision demos, AI caption utilities, and geospatial tools",
      "Authored clear technical documentation, interactive code sandboxes, and reproducible README guides",
      "Participated in developer hackathons and peer code review cycles",
    ],
    skills: ["Open Source", "Documentation", "Python", "React", "Community"],
  },
];
