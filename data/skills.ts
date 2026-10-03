export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    level?: "Core" | "Proficient" | "Exploring";
    tag?: string;
  }[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Foundational & systems programming languages for scalable software architecture.",
    icon: "code",
    skills: [
      { name: "C", level: "Core", tag: "Systems" },
      { name: "C++", level: "Core", tag: "Data Structures & Algorithms" },
      { name: "Python", level: "Core", tag: "AI / ML & Automation" },
      { name: "Java", level: "Proficient", tag: "OOP & Backend" },
      { name: "JavaScript", level: "Core", tag: "Modern ES6+" },
      { name: "TypeScript", level: "Core", tag: "Type-Safe Full-Stack" },
    ],
  },
  {
    title: "Frontend Engineering",
    description: "Crafting fluid, accessible, and high-performance user interfaces with modern frameworks.",
    icon: "layout",
    skills: [
      { name: "React", level: "Core", tag: "Component Architecture" },
      { name: "Next.js", level: "Core", tag: "App Router & SSR" },
      { name: "Tailwind CSS", level: "Core", tag: "Design Systems" },
      { name: "HTML5", level: "Core", tag: "Semantic Markup" },
      { name: "CSS3", level: "Core", tag: "Animations & Responsive" },
    ],
  },
  {
    title: "Backend & Systems",
    description: "Engineering resilient RESTful services, serverless endpoints, and high-throughput pipelines.",
    icon: "server",
    skills: [
      { name: "FastAPI", level: "Core", tag: "High-Performance Python" },
      { name: "Node.js", level: "Proficient", tag: "Event-Driven I/O" },
      { name: "Express.js", level: "Proficient", tag: "Microservices" },
      { name: "REST APIs", level: "Core", tag: "API Design & OpenAPI" },
    ],
  },
  {
    title: "Artificial Intelligence & ML",
    description: "Developing intelligent agents, computer vision models, and LLM-driven workflows.",
    icon: "brain",
    skills: [
      { name: "Generative AI", level: "Core", tag: "Multimodal Models" },
      { name: "LLMs & Prompt Eng", level: "Core", tag: "Gemini / GPT" },
      { name: "RAG Architectures", level: "Proficient", tag: "Vector Embeddings" },
      { name: "Computer Vision", level: "Core", tag: "OpenCV & Face Detection" },
      { name: "OCR Pipelines", level: "Proficient", tag: "Document Analysis" },
    ],
  },
  {
    title: "Databases & Storage",
    description: "Designing relational schemas, document collections, and optimized queries.",
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: "Core", tag: "Relational & Structured" },
      { name: "MongoDB", level: "Proficient", tag: "NoSQL & Document" },
      { name: "SQLite", level: "Core", tag: "Embedded & Fast Caching" },
    ],
  },
  {
    title: "Developer Tools & DevOps",
    description: "Industry-standard tooling for continuous delivery, version control, and cloud hosting.",
    icon: "terminal",
    skills: [
      { name: "Git", level: "Core", tag: "Version Control" },
      { name: "GitHub", level: "Core", tag: "CI/CD & Collaboration" },
      { name: "Vercel", level: "Core", tag: "Edge Deployments" },
      { name: "Linux / Bash", level: "Proficient", tag: "Environment" },
      { name: "VS Code", level: "Core", tag: "Productivity" },
    ],
  },
];
