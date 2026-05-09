import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const techStack = ['Python', 'C++', 'React', 'Node.js', 'MySQL', 'IoT', 'AI/ML', 'OpenCV'];

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background-particles"></div>
      
      <div className="container hero-layout">
        {/* Left Column */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={itemVariants} className="hero-greeting">
            Hi, I'm <span className="hero-name-gradient">Debajyoti Das</span>
          </motion.p>
          
          <motion.h1 variants={itemVariants} className="hero-headline">
            CSE Student | AI & Full Stack Developer | Hackathon Builder | Robotics with AI Enthusiast
          </motion.h1>
          
          <motion.p variants={itemVariants} className="hero-description">
            Passionate about artificial intelligence and solving real-world problems. Experienced in fast-paced hackathons and building robust software. I have a strong interest in Full Stack Development, IoT, and Robotics with AI, always keeping a continuous learning mindset.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-working-on glass">
            <span className="working-on-label">Currently Working On:</span>
            <span className="working-on-projects">AI Resume Analyzer • Face Liveness Detection • Expense Tracker • Robotics + AI Projects</span>
          </motion.div>
          
          <motion.div variants={itemVariants} className="hero-actions">
            <a href="/Debajyoti_Das_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Download CV <FiDownload />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary icon-btn">
              <FiGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn-secondary icon-btn">
              <FiLinkedin />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me <FiMail />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-tech-stack">
            {techStack.map((tech, index) => (
              <span key={index} className="tech-chip">{tech}</span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div 
          className="hero-graphic-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <motion.div variants={floatVariants} animate="animate" className="hero-graphic">
            <div className="glowing-outline">
              <div className="graphic-inner glass">
                <div className="graphic-code-snippet">
                  <pre>
                    <code>
                      <span className="code-keyword">const</span> developer = {'{'}
                      <br/>  name: <span className="code-string">"Debajyoti"</span>,
                      <br/>  roles: [<span className="code-string">"AI"</span>, <span className="code-string">"Full Stack"</span>],
                      <br/>  builds: [<span className="code-string">"Real Projects"</span>]
                      <br/>{'}'};
                    </code>
                  </pre>
                </div>
              </div>
            </div>
            
            <div className="graphic-floating-element element-1 glass">AI</div>
            <div className="graphic-floating-element element-2 glass">{'</>'}</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
