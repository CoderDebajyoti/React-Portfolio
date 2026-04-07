import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiBookOpen } from 'react-icons/fi';

const ExperienceSection = () => {
  const experiences = [
    {
      type: "education",
      title: "B.Tech in Computer Science & Engineering",
      org: "Swami Vivekananda Institute of Science and Technology, MAKAUT",
      date: "Expected Graduation: 2027",
      desc: "CGPA: 8.26",
      icon: <FiBookOpen />
    },
    {
      type: "course",
      title: "Joy of Computing Using Python",
      org: "NPTEL",
      date: "Completed",
      desc: "Score: 85%",
      icon: <FiBookOpen />
    },
    {
      type: "achievement",
      title: "Hackathon Participant & Competitor",
      org: "Various National Hackathons",
      date: "Current",
      desc: "Smart India Hackathon (3 years), NASA Space Apps Challenge, ISRO Bharatiya Antariksh Hackathon",
      icon: <FiAward />
    },
    {
      type: "achievement",
      title: "EY Techathon 5.0",
      org: "EY",
      date: "Current",
      desc: "Selected for the next round of competition showcasing technical proficiency.",
      icon: <FiAward />
    },
    {
      type: "achievement",
      title: "Programming Accolades",
      org: "HackerRank",
      date: "Achieved",
      desc: "4⭐ HackerRank badge in C programming.",
      icon: <FiAward />
    }
  ];

  return (
    <section id="experience" className="container">
      <h2 className="section-title">Experience & Achievements</h2>
      
      <div className="timeline" style={{ position: 'relative', marginTop: '3rem' }}>
        <div className="timeline-line" style={{ position: 'absolute', left: '20px', top: 0, bottom: 0, width: '2px', background: 'var(--glass-border)' }}></div>
        
        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', position: 'relative' }}
          >
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-secondary)', border: '2px solid var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, color: 'var(--accent-cyan)' }}>
              {exp.icon}
            </div>
            <div className="glass timeline-content" style={{ padding: '1.5rem 2rem', borderRadius: '12px', flexGrow: 1 }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-purple)', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>
                {exp.date}
              </span>
              <h3 style={{ fontSize: '1.3rem', margin: '0.5rem 0', fontFamily: 'var(--font-heading)' }}>{exp.title}</h3>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>{exp.org}</h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{exp.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
