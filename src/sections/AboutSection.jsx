import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="container">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="glass about-card"
        style={{ padding: '3rem', borderRadius: '16px', marginTop: '2rem' }}
      >
        <h2 className="section-title">My Journey in Tech</h2>
        <div style={{ marginTop: '2rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            I am a highly motivated third-year Computer Science Engineering student with a core focus on blending web architecture, artificial intelligence, and IoT systems into cohesive real-world products.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            My foundation lies in analytical problem-solving with a CGPA of 8.26 from Swami Vivekananda Institute of Science and Technology. Beyond textbooks, I dive into hackathons and experimental side-projects. Whether I'm building automated smart dustbins to improve hygiene or wiring AI models to generate contextual content, I thrive in the space where hardware meets software.
          </p>
          <p>
            When I'm not coding, I'm continuously exploring emerging technologies, preparing for challenges like the Smart India Hackathon and NASA Space Apps Challenge, and striving to grow into a versatile and impactful software engineer.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
