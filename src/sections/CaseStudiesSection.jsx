import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiCheckCircle, FiCpu, FiAlertCircle, FiTrendingUp, FiLayers, FiCode, FiChevronDown, FiChevronUp, FiBookOpen } from 'react-icons/fi';

import faceLivenessImg from '../assets/case-studies/face_liveness_banner_1778352758331.png';
import voiceMapImg from '../assets/case-studies/voice_map_banner_1778352778367.png';
import resumeAnalyzerImg from '../assets/case-studies/resume_analyzer_banner_1778352799612.png';

const caseStudies = [
  {
    id: 1,
    title: "Face Liveness Detection System",
    elevatorPitch: "An anti-spoofing security system leveraging ML models to distinguish real human faces from spoof attempts with 98% accuracy.",
    image: faceLivenessImg,
    techStack: ["Python", "TensorFlow", "OpenCV", "scikit-learn", "Flask"],
    problemStatement: {
      issue: "Traditional face verification systems are vulnerable to spoofing attacks using printed photos or digital screens.",
      matters: "Biometric security is only as strong as its weakest link. If a printed photo can bypass a system, it cannot be trusted for financial or sensitive authentication.",
      limitations: "Existing cloud-based APIs were either too expensive, introduced significant latency, or failed against 3D mask attacks."
    },
    solution: {
      works: "The system captures real-time video frames and analyzes spatial depth and texture anomalies to detect presentation attacks.",
      logic: "Uses a multi-modal approach combining eye-blink detection, facial landmark depth estimation, and texture micro-patterns.",
      models: "A lightweight CNN model (under 5MB) fine-tuned for edge inference, combined with Haar Cascades for rapid face localization.",
      architecture: "Browser-based video capture -> Local or edge processing -> Flask API endpoint for model inference -> Response back to client."
    },
    challenges: [
      "Real-time browser inference optimization without lagging the UI.",
      "Reducing model size below 5MB for fast loading.",
      "Minimizing false positives under extreme lighting conditions.",
      "Cross-browser compatibility for camera access."
    ],
    features: [
      "Real-time blink detection",
      "Depth mapping and texture analysis",
      "Low-latency processing (<200ms)",
      "Robustness against 2D print attacks"
    ],
    optimizations: "Quantized the TensorFlow model to INT8 to reduce size and improve inference speed on CPUs by 3x without significant accuracy loss.",
    results: [
      "Secured authentication pipelines by rejecting 99% of 2D spoofing attempts.",
      "Achieved sub-200ms inference latency.",
      "Reduced bandwidth usage by processing frames locally before sending to the server."
    ],
    future: [
      "Multi-face support and spoof detection in crowded frames.",
      "Integration with WebAssembly for pure client-side inference.",
      "Protection against 3D silicone mask attacks."
    ],
    journey: "This project started as a research exploration into biometric security vulnerabilities and evolved into a production-ready edge AI solution optimized for low latency.",
    github: "https://github.com/CoderDebajyoti",
    demo: null
  },
  {
    id: 2,
    title: "Voice-Enabled Geospatial Map UI",
    elevatorPitch: "Architected a completely hands-free 2D/3D map navigation system integrating multiple map layers and natural language voice commands.",
    image: voiceMapImg,
    techStack: ["JavaScript", "React", "OpenLayers", "CesiumJS", "Web Speech API"],
    problemStatement: {
      issue: "Traditional GIS applications require complex mouse/keyboard interactions, making them inaccessible for hands-free scenarios (e.g., field operations, driving).",
      matters: "Accessibility and efficiency in geospatial analysis often dictate user adoption in critical environments.",
      limitations: "Current maps lack contextual voice-to-action translation, usually only supporting simple search queries rather than map manipulation."
    },
    solution: {
      works: "Translates natural language voice inputs into actionable map commands like panning, zooming, and layer toggling.",
      logic: "Parses Web Speech API output, extracts intent (e.g., 'go to', 'zoom in', 'show 3D'), and maps it to OpenLayers or Cesium API calls.",
      models: "Leveraged Web Speech API and explored OpenAI for advanced intent extraction and named entity recognition.",
      architecture: "React Frontend -> Speech Recognition Layer -> Intent Parser -> Map Controller (OpenLayers/Cesium)."
    },
    challenges: [
      "Normalizing continuous audio streams into precise geographical coordinate commands without noticeable lag.",
      "Handling variations in user accents and phrasing.",
      "Seamlessly transitioning between 2D (OpenLayers) and 3D (Cesium) contexts while maintaining state."
    ],
    features: [
      "Voice-driven panning and zooming",
      "Instant 2D/3D terrain toggling",
      "Global location search via voice",
      "Multi-layer satellite mapping"
    ],
    optimizations: "Implemented a debounce mechanism on the voice parser to prevent multiple conflicting API calls during continuous speech.",
    results: [
      "Enabled 100% hands-free geospatial navigation.",
      "Created a seamless, interactive UI bridging two complex mapping libraries.",
      "Improved accessibility for non-technical users interacting with complex GIS data."
    ],
    future: [
      "Integration of local LLMs for fully offline voice parsing.",
      "More granular command sets (e.g., 'measure distance from here to Paris').",
      "Mobile optimization for field workers."
    ],
    journey: "Built initially for a hackathon as a Team Lead, navigating API limits and discovering the complexities of unifying distinct 2D and 3D rendering engines into one cohesive UX.",
    github: "https://github.com/CoderDebajyoti/Voice-Enabled-Geospatial-Map-Web-App",
    demo: "https://voice-enabled-geospatial-map.vercel.app/"
  },
  {
    id: 3,
    title: "AI Resume Analyzer",
    elevatorPitch: "An automated resume screening tool using LLMs to extract skills, match job roles, and reduce manual HR screening time by 80%.",
    image: resumeAnalyzerImg,
    techStack: ["Python", "Streamlit", "Gemini API", "PyPDF2", "Pandas"],
    problemStatement: {
      issue: "HR professionals spend over 70% of their time manually screening unstructured resumes.",
      matters: "Manual screening leads to slow hiring cycles, human bias, and frequently missed qualified candidates due to keyword mismatches.",
      limitations: "Standard ATS systems use rigid keyword matching, failing to understand contextual experience or synonymous skills."
    },
    solution: {
      works: "Uploads PDFs/DOCX, extracts text, and passes it to an LLM with a specialized prompt to generate a structured candidate profile and fitment score.",
      logic: "Uses semantic understanding rather than exact keyword matching to infer candidate capability.",
      models: "Google Gemini Pro API for contextual NLP processing.",
      architecture: "Streamlit UI -> Document Parsing Engine -> Prompt Engineering Layer -> Gemini API -> Analytical Dashboard."
    },
    challenges: [
      "Handling varied and complex PDF/DOCX layouts without losing data integrity.",
      "Structuring the unpredictable output of LLMs into reliable JSON format for the dashboard.",
      "Managing API rate limits and optimizing prompt token size."
    ],
    features: [
      "Automated text extraction from PDFs",
      "Contextual skill matching",
      "Role fitment scoring out of 100",
      "Visual analytics dashboard"
    ],
    optimizations: "Refined prompt engineering to force strict JSON schema output from the LLM, reducing parsing errors by 95%.",
    results: [
      "Reduced screening latency to <2 seconds per resume.",
      "Provided unbiased, structured skill-matching analysis.",
      "Enabled immediate, actionable insights for recruiters via visual charts."
    ],
    future: [
      "Batch processing for hundreds of resumes simultaneously.",
      "Integration with existing ATS software via webhooks.",
      "Fine-tuning a local open-source LLM for data privacy compliance."
    ],
    journey: "Developed to solve a real-world pain point I observed in recruitment, focusing heavily on bridging the gap between raw AI output and actionable business UI.",
    github: "https://github.com/CoderDebajyoti/AI-Resume-Analyzer",
    demo: "https://ai-resume-analyzer.vercel.app/"
  }
];

const CaseStudyCard = ({ study, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      className={`case-study-card glass ${isEven ? 'layout-even' : 'layout-odd'}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="case-study-visual">
        <div className="image-container">
          <img src={study.image} alt={study.title} />
          <div className="image-overlay"></div>
        </div>
        <div className="cs-tech-stack">
          {study.techStack.map((tech, i) => (
            <span key={i} className="cs-tech-badge">{tech}</span>
          ))}
        </div>
      </div>

      <div className="case-study-content">
        <h3 className="cs-title">{study.title}</h3>
        <p className="cs-pitch">{study.elevatorPitch}</p>

        <div className="cs-journey">
          <FiBookOpen className="cs-icon accent-purple" />
          <p><em>"{study.journey}"</em></p>
        </div>

        <div className="cs-core-info">
          <div className="cs-info-block">
            <h4><FiAlertCircle className="cs-icon" /> Problem Statement</h4>
            <ul>
              <li><strong>Issue:</strong> {study.problemStatement.issue}</li>
              <li><strong>Why it matters:</strong> {study.problemStatement.matters}</li>
            </ul>
          </div>

          <div className="cs-info-block">
            <h4><FiTrendingUp className="cs-icon" /> Impact</h4>
            <ul className="cs-results-list">
              {study.results.map((res, i) => <li key={i}>{res}</li>)}
            </ul>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              className="cs-expanded-details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="cs-detail-grid">
                <div className="cs-detail-section">
                  <h4><FiLayers className="cs-icon" /> Architecture & Solution</h4>
                  <p><strong>How it works:</strong> {study.solution.works}</p>
                  <p><strong>Architecture:</strong> {study.solution.architecture}</p>
                  <p><strong>Models/APIs:</strong> {study.solution.models}</p>
                </div>
                
                <div className="cs-detail-section">
                  <h4><FiCheckCircle className="cs-icon" /> Challenges Solved</h4>
                  <ul className="cs-bullet-list">
                    {study.challenges.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                  <p className="cs-optimization"><strong>Optimization:</strong> {study.optimizations}</p>
                </div>

                <div className="cs-detail-section full-width">
                  <h4><FiCode className="cs-icon" /> Future Engineering</h4>
                  <div className="cs-future-tags">
                    {study.future.map((f, i) => <span key={i} className="cs-future-tag">{f}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="cs-actions">
          <button className="btn-secondary cs-expand-btn" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? <>Hide Deep Dive <FiChevronUp /></> : <>Read Deep Dive <FiChevronDown /></>}
          </button>
          
          <div className="cs-links">
            {study.github && (
              <a href={study.github} target="_blank" rel="noopener noreferrer" className="cs-link-icon">
                <FiGithub />
              </a>
            )}
            {study.demo && (
              <a href={study.demo} target="_blank" rel="noopener noreferrer" className="cs-link-icon demo-link">
                <FiExternalLink /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CaseStudiesSection = () => {
  return (
    <section id="case-studies" className="container" style={{ paddingBottom: '100px', paddingTop: '100px' }}>
      <div className="section-header text-center">
        <h2 className="section-title">Featured Case Studies</h2>
        <p className="projects-subtitle" style={{ maxWidth: '800px' }}>
          A deep dive into the engineering process, architecture decisions, and optimization techniques behind my most technically complex systems.
        </p>
      </div>

      <div className="case-studies-container">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={study.id} study={study} index={index} />
        ))}
      </div>
    </section>
  );
};

export default CaseStudiesSection;
