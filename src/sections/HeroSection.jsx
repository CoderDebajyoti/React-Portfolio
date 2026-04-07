import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.3 
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background-particles"></div>
      <motion.div 
        className="container hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={itemVariants} className="hero-greeting">
          Hi, I'm
        </motion.p>
        <motion.h1 variants={itemVariants} className="hero-name">
          Debajyoti Das
        </motion.h1>
        <motion.h2 variants={itemVariants} className="hero-roles">
          I am a{' '}
          <span className="text-gradient">
            <Typewriter
              words={['Full-Stack Developer', 'AI & IoT Enthusiast', 'Problem Solver']}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </span>
        </motion.h2>
        <motion.p variants={itemVariants} className="hero-description">
          Computer Science Engineer passionate about building intelligent, scalable, and user-centric applications using Web, AI, and IoT technologies.
        </motion.p>
        
        <motion.div variants={itemVariants} className="hero-actions">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a href="/Debajyoti_Das_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Download CV <FiDownload />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
