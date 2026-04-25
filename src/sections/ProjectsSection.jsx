import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const ProjectsSection = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web', 'AI', 'IoT'];

  const projects = [
    {
      title: "AI Resume Analyzer",
      description: "Automated resume screening utilizing large language models to provide tailored feedback and improvement suggestions.",
      tech: ["React", "Node.js", "Gemini API"],
      category: "AI",
      featured: true,
      github: "https://github.com/CoderDebajyoti/AI-Resume-Analyzer",
      demo: "https://ai-resume-analyzer.vercel.app/"
    },
    {
      title: "Voice-Enabled Geospatial Map Web App",
      description: "Voice-controlled map navigation interacting with multiple map layers. Built as Team Lead during a major Hackathon.",
      tech: ["JavaScript", "OpenLayers", "Web APIs"],
      category: "Web",
      featured: true,
      github: "https://github.com/CoderDebajyoti/Voice-Enabled-Geospatial-Map-Web-App",
      demo: "https://voice-enabled-geospatial-map.vercel.app/"
    },
    {
      title: "Real-Time Chat Application",
      description: "Instant messaging platform featuring live presence detection, secure authentication, and real-time sockets.",
      tech: ["React", "Firebase", "Socket.io"],
      category: "Web",
      github: "https://github.com/CoderDebajyoti/Real-Time-Chat-Application",
      demo: "https://real-time-chat-application.vercel.app/"
    },
    {
      title: "Gemini-Powered Caption Generator",
      description: "AI-based caption generator utilizing Gemini APIs to produce rich, contextual images and text captions natively.",
      tech: ["Python", "Generative AI", "APIs"],
      category: "AI",
      github: "https://github.com/CoderDebajyoti/Gemini-Powered-Caption-Generator",
      demo: "https://gemini-powered-caption-generator.streamlit.app/"
    },
    {
      title: "Smart Dustbin",
      description: "Automated smart dustbin utilizing ultrasonic sensors to improve hygiene through seamless touchless operation.",
      tech: ["Arduino", "Sensors", "C++"],
      category: "IoT",
      isHardware: true
    },
    {
      title: "Expense Tracker Web App",
      description: "Full-stack CRUD application tracking expenses efficiently, offering category-wise analytics in a clean, responsive UI.",
      tech: ["HTML", "CSS", "JS", "PHP"],
      category: "Web",
      github: "https://github.com/CoderDebajyoti/Expense-Tracker",
      demo: "https://expense-tracker.vercel.app/"
    },
    {
      title: "AI Code Explainer",
      description: "Developer tool that parses complex code snippets and provides plain-English architectural summaries using AI.",
      tech: ["React", "OpenAI API", "TailwindCSS"],
      category: "AI",
      github: "https://github.com/CoderDebajyoti/AI-Code-Explainer",
      demo: null
    },
    {
      title: "Face Liveness Detection System",
      description: "Advanced anti-spoofing security system leveraging ML models to distinguish between live human faces and imagery.",
      tech: ["Python", "OpenCV", "Machine Learning"],
      category: "AI",
      github: "https://github.com/CoderDebajyoti",
      demo: null
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="container" style={{ paddingBottom: '80px' }}>
      <h2 className="section-title">Featured Projects</h2>
      
      {/* Category Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
              fontFamily: 'var(--font-heading)',
              fontWeight: '600',
              cursor: 'pointer',
              border: filter === cat ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)',
              background: filter === cat ? 'rgba(0, 240, 255, 0.1)' : 'var(--bg-secondary)',
              color: filter === cat ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              transition: 'var(--transition)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {/* Projects Grid */}
      <motion.div 
        layout
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}
      >
        <AnimatePresence>
          {filteredProjects.map((proj, idx) => (
            <motion.div
              layout
              key={proj.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ 
                y: -10, 
                boxShadow: proj.featured ? "0 20px 40px rgba(0, 240, 255, 0.3)" : "0 20px 40px rgba(138, 43, 226, 0.2)",
                borderColor: proj.featured ? "var(--accent-cyan)" : "var(--accent-purple)" 
              }}
              className="glass project-card"
              style={{ 
                padding: '2rem', 
                borderRadius: '16px', 
                display: 'flex', 
                flexDirection: 'column', 
                position: 'relative', 
                overflow: 'hidden',
                border: proj.featured ? '1px solid var(--accent-cyan)' : '1px solid var(--glass-border)',
                background: proj.featured ? 'linear-gradient(145deg, rgba(20,20,30,0.8), rgba(0,240,255,0.05))' : 'var(--glass-bg)'
              }}
            >
              {proj.featured && (
                <span style={{ 
                  position: 'absolute', top: '15px', right: '-35px', background: 'var(--accent-cyan)', 
                  color: '#000', fontSize: '0.75rem', fontWeight: 'bold', padding: '0.3rem 2.5rem', 
                  transform: 'rotate(45deg)', letterSpacing: '1px'
                }}>
                  FEATURED
                </span>
              )}

              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)', paddingRight: proj.featured ? '2rem' : '0' }}>
                {proj.title}
              </h3>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1, fontSize: '0.95rem' }}>
                {proj.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {proj.tech.map((t, i) => (
                  <span key={i} style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem', background: 'var(--bg-primary)', borderRadius: '4px', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', fontWeight: '500' }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                {proj.isHardware ? (
                  <div style={{ width: '100%', textAlign: 'center', padding: '0.8rem', background: 'rgba(138, 43, 226, 0.1)', border: '1px solid var(--accent-purple)', borderRadius: '8px', color: 'var(--accent-purple)', fontWeight: '600', fontSize: '0.9rem' }}>
                    Hardware Project (Arduino-based)
                  </div>
                ) : (
                  <>
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ flex: 1, padding: '0.6rem', fontSize: '0.9rem' }}>
                        <FiGithub size={18} /> View Code
                      </a>
                    )}
                    {proj.demo && (
                      <a href={proj.demo} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ flex: 1, padding: '0.6rem', fontSize: '0.9rem', border: 'none' }}>
                        <FiExternalLink size={18} /> Live Demo
                      </a>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
