import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaJs, FaPhp, FaGithub, FaReact
} from 'react-icons/fa';
import { SiC, SiArduino, SiCreatereactapp } from 'react-icons/si';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C", icon: <SiC /> },
        { name: "Python", icon: <FaPython /> },
        { name: "Java", icon: <FaJava /> }
      ]
    },
    {
      title: "Core CS",
      skills: [
        { name: "Data Structures", icon: null },
        { name: "Algorithms", icon: null },
        { name: "OOPs", icon: null }
      ]
    },
    {
      title: "Web & Emerging Tech",
      skills: [
        { name: "HTML & CSS", icon: <FaHtml5 /> },
        { name: "JavaScript", icon: <FaJs /> },
        { name: "React / Vite", icon: <FaReact /> },
        { name: "PHP", icon: <FaPhp /> },
        { name: "Gen AI", icon: null }
      ]
    },
    {
      title: "Tools & Hardware",
      skills: [
        { name: "Git", icon: <FaGithub /> },
        { name: "Arduino", icon: <SiArduino /> }
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="container">
      <h2 className="section-title">My Skills</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {skillCategories.map((cat, idx) => (
          <motion.div 
            key={idx}
            className="glass"
            style={{ padding: '2rem', borderRadius: '12px' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '1.5rem', fontSize: '1.3rem' }}>{cat.title}</h3>
            <motion.div 
              className="skills-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}
            >
              {cat.skills.map((skill, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 15px var(--accent-glow)" }}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '0.5rem', 
                    padding: '0.5rem 1rem', 
                    background: 'var(--bg-secondary)', 
                    border: '1px solid var(--glass-border)',
                    borderRadius: '8px',
                    cursor: 'default',
                    transition: 'var(--transition)'
                  }}
                >
                  {skill.icon && <span style={{ color: 'var(--accent-purple)' }}>{skill.icon}</span>}
                  <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
