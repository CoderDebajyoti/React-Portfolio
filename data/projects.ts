export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: "AI / ML" | "Full-Stack" | "Geospatial / Systems" | "Computer Vision";
  technologies: string[];
  image: string;
  github: string;
  live?: string;
  featured: boolean;
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export const projectsData: Project[] = [
  {
    id: "identfy",
    title: "iDenTFy",
    tagline: "AI-Powered Identity & Document Verification Platform",
    description:
      "Enterprise-grade identity verification system utilizing facial biometrics and OCR to validate government IDs and detect document forgery in real-time.",
    longDescription:
      "iDenTFy provides automated digital KYC and identity verification. It combines advanced computer vision models for biometric face matching (99.4% accuracy) with deep OCR pipelines to parse passports, driver licenses, and national IDs. Designed with a FastAPI backend and a responsive React frontend, it provides anti-spoofing liveness checks and instant tamper detection.",
    category: "AI / ML",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "OCR",
      "Computer Vision",
      "OpenCV",
      "Docker",
    ],
    image: "/images/projects/identfy.jpg",
    github: "https://github.com/CoderDebajyoti/iDenTFy",
    live: "https://identfy-demo.vercel.app",
    featured: true,
    highlights: [
      "Real-time biometric facial matching with 99.4% match confidence score",
      "Automated document OCR with bounding box coordinate extraction",
      "Liveness detection algorithm to prevent 2D photo spoofing attacks",
      "Sleek dark/light dashboard with comprehensive audit verification logs",
    ],
    metrics: [
      { label: "Accuracy", value: "99.4%" },
      { label: "Latency", value: "<1.2s" },
      { label: "Fields Parsed", value: "14+" },
    ],
  },
  {
    id: "aajeevika-saathi",
    title: "Aajeevika Saathi",
    tagline: "AI-Driven Voice Livelihood & Skill Recommendation Platform",
    description:
      "Multilingual voice assistant bridging underprivileged rural communities to localized skill training programs, government welfare schemes, and employment pathways.",
    longDescription:
      "Aajeevika Saathi addresses the digital literacy gap by offering an intuitive voice-first interface in regional languages like Hindi and Bengali. Users can articulate their skills and aspirations verbally, and the AI agent processes the intent to recommend tailored vocational courses, micro-entrepreneurship grants, and nearby cluster jobs.",
    category: "AI / ML",
    technologies: [
      "React Native",
      "TypeScript",
      "AI / Speech API",
      "Voice Interaction",
      "Node.js",
      "Tailwind CSS",
    ],
    image: "/images/projects/aajeevika.jpg",
    github: "https://github.com/CoderDebajyoti/Aajeevika-Saathi",
    live: "https://aajeevika-saathi.web.app",
    featured: true,
    highlights: [
      "Hands-free conversational voice AI with real-time waveform feedback",
      "Vernacular language processing for Hindi, Bengali, and English dialects",
      "Personalized livelihood pathway roadmap generator with step-by-step guidance",
      "Low-bandwidth optimized UI designed for tier-2/3 rural network conditions",
    ],
    metrics: [
      { label: "Languages", value: "3+" },
      { label: "Voice Latency", value: "~450ms" },
      { label: "Skill Categories", value: "25+" },
    ],
  },
  {
    id: "voice-geospatial-map",
    title: "Voice-Enabled Geospatial Map",
    tagline: "Voice-Controlled 3D Geospatial Navigation & Terrain Engine",
    description:
      "Interactive 3D GIS web application that allows analysts to query elevation profiles, plot satellite trajectories, and compute mountain passes via spoken natural language.",
    longDescription:
      "A high-performance geospatial visualization suite combining Cesium 3D globes and OpenLayers 2D mapping. By integrating speech recognition and semantic spatial reasoning, users can simply state 'Calculate mountain route from Zurich to Aosta' or 'Display 3D satellite layer' to trigger complex GIS computations, altitude slope charts, and terrain rendering.",
    category: "Geospatial / Systems",
    technologies: [
      "React",
      "JavaScript",
      "OpenLayers",
      "Cesium.js",
      "Web Audio API",
      "Tailwind CSS",
    ],
    image: "/images/projects/geospatial.jpg",
    github: "https://github.com/CoderDebajyoti/Voice-Geospatial-Map",
    live: "https://voice-geo-map.vercel.app",
    featured: true,
    highlights: [
      "Seamless dual-engine architecture bridging 2D OpenLayers and 3D Cesium terrain",
      "Spoken NLP query parsing converting speech into geospatial coordinates and bounding filters",
      "Dynamic elevation gain profile charts with real-time gradient slope metrics",
      "Interactive HUD controls for satellite, terrain, and traffic layers",
    ],
    metrics: [
      { label: "Globe FPS", value: "60 FPS" },
      { label: "Voice Queries", value: "Instant" },
      { label: "Terrain Levels", value: "Global" },
    ],
  },
  {
    id: "gemini-caption-generator",
    title: "Gemini-Powered Caption Studio",
    tagline: "Multimodal AI Content Studio for Creative Copywriting",
    description:
      "Multimodal generative AI workspace leveraging Google Gemini Vision to inspect images and produce engaging, high-converting social media captions and hashtags.",
    longDescription:
      "An intelligent creative suite that analyzes visual tone, lighting, subjects, and emotional resonance in uploaded images. Users can tune parameters like Creativity, Humor, and Professionalism to produce tailored multi-platform copy (Instagram, LinkedIn, X/Twitter) complete with contextual hashtags and engagement hooks.",
    category: "AI / ML",
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini Pro Vision",
      "Prompt Engineering",
      "FastAPI",
    ],
    image: "/images/projects/gemini-caption.jpg",
    github: "https://github.com/CoderDebajyoti/Gemini-Caption-Generator",
    live: "https://gemini-captions.streamlit.app",
    featured: true,
    highlights: [
      "Multimodal image context breakdown using Gemini Vision embeddings",
      "Dynamic tone adjustment sliders (Creativity, Humor, Professionalism)",
      "Multi-channel export cards with one-click copy and character counter",
      "Automatic hashtag clustering and trending keyword suggestions",
    ],
    metrics: [
      { label: "Platforms", value: "3 Channels" },
      { label: "Generation Time", value: "<2.0s" },
      { label: "Tone Presets", value: "6 Modes" },
    ],
  },
  {
    id: "face-recognition-attendance",
    title: "Face Recognition Attendance System",
    tagline: "Real-Time Biometric Attendance & Classroom Analytics",
    description:
      "Automated attendance tracking platform processing live multi-camera feeds with OpenCV facial detection, recognition embeddings, and SQLite logging.",
    longDescription:
      "A robust computer vision solution designed for academic lecture halls and corporate workspaces. It captures video streams at 30+ FPS, recognizes pre-enrolled students within 200ms, logs timestamps to an embedded SQLite database, and presents attendance statistics, late arrivals, and unknown individual alerts on an intuitive administrative dashboard.",
    category: "Computer Vision",
    technologies: [
      "Python",
      "OpenCV",
      "SQLite",
      "Face Recognition",
      "Tkinter / Web UI",
      "NumPy",
    ],
    image: "/images/projects/face-attendance.jpg",
    github: "https://github.com/CoderDebajyoti/Face-Recognition-Attendance",
    live: "https://github.com/CoderDebajyoti/Face-Recognition-Attendance",
    featured: false,
    highlights: [
      "Simultaneous multi-face detection and bounding box labeling across feeds",
      "Automated anti-duplicate timestamp throttling within lecture periods",
      "Instant unknown person identification alert system",
      "Exportable CSV/Excel reports and interactive visual attendance charts",
    ],
    metrics: [
      { label: "Detection Speed", value: "35 FPS" },
      { label: "False Positive", value: "<0.8%" },
      { label: "Capacity", value: "500+ Students" },
    ],
  },
];
