import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

const ContactSection = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(null);

    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/debajyoti.475@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: data.user_name,
          email: data.user_email,
          message: data.message,
          _subject: "New Contact Form Submission from Portfolio!"
        })
      });

      if (response.ok) {
        setSuccess(true);
        formRef.current.reset();
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="container" style={{ paddingBottom: '100px' }}>
      <h2 className="section-title">Get In Touch</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '4rem', marginTop: '3rem' }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="contact-info"
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
          <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)' }}>Contact Information</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--accent-cyan)' }}><FiMail size={24} /></div>
              <span>debajyoti.475@gmail.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--accent-cyan)' }}><FiPhone size={24} /></div>
              <span>+91 7001386092</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--accent-cyan)' }}><FiMapPin size={24} /></div>
              <span>Baraipur, West Bengal, India</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
            <a href="https://github.com/CoderDebajyoti" target="_blank" rel="noopener noreferrer" style={{ padding: '0.8rem', background: 'var(--bg-secondary)', borderRadius: '50%', color: 'var(--text-primary)', border: '1px solid var(--glass-border)' }}>
              <FiGithub size={22} />
            </a>
            <a href="https://linkedin.com/in/coder-debajyoti-das" target="_blank" rel="noopener noreferrer" style={{ padding: '0.8rem', background: 'var(--bg-secondary)', borderRadius: '50%', color: 'var(--text-primary)', border: '1px solid var(--glass-border)' }}>
              <FiLinkedin size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <form ref={formRef} onSubmit={handleSubmit} className="glass" style={{ padding: '2.5rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Your Name</label>
              <input type="text" name="user_name" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Your Email</label>
              <input type="email" name="user_email" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
              <textarea name="message" rows="5" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}></textarea>
            </div>
            
            <button type="submit" className="btn-primary" disabled={loading} style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
              {loading ? 'Sending...' : <>Send Message <FiSend /></>}
            </button>
            
            {success && <p style={{ color: 'limegreen', marginTop: '1rem' }}>Message sent successfully!</p>}
            {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
