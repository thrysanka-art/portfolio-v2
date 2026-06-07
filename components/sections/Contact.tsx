'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCheckCircle } from 'react-icons/fi';

const socialLinks = [
  {
    icon: FiMail,
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=sreesankar6181@gmail.com',
    value: 'sreesankar6181@gmail.com',
    color: '#ffffff',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/2sreesankars',
    value: 'linkedin.com/in/2sreesankars',
    color: '#ffffff',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/thrysanka-art',
    value: 'github.com/thrysanka-art',
    color: '#ffffff',
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    // First try: Client-side submission directly to Web3Forms
    if (accessKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formState.name,
            email: formState.email,
            message: formState.message,
            subject: 'New Contact Message from Portfolio Website',
          }),
        });

        const result = await response.json();
        if (result.success) {
          setSent(true);
          setFormState({ name: '', email: '', message: '' });
          setSending(false);
          return;
        } else {
          console.warn("Direct Web3Forms submission returned success: false, trying API route fallback...", result);
        }
      } catch (error) {
        console.warn("Direct Web3Forms submission failed (possibly ad-blocker or CORS), trying API route fallback...", error);
      }
    }

    // Second try: Fallback to Next.js API route proxy (server-side submission)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSent(true);
        setFormState({ name: '', email: '', message: '' });
      } else {
        alert("Failed to send message: " + (result.message || "Unknown error"));
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred while sending the message. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 8rem) 1.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px',
        height: '700px',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 40%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#ffffff', fontWeight: 500 }}>
            Get In Touch
          </span>
          <h2
            className="section-heading gradient-text-static"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginTop: '0.75rem', marginBottom: '1rem' }}
          >
            Contact
          </h2>
          <p style={{ color: 'rgba(136,146,164,0.8)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7, fontSize: '0.95rem' }}>
            Have a project idea or collaboration in mind? I&apos;d love to connect and discuss how we can build something incredible together.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-bright"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem 1.5rem',
                  borderRadius: '16px',
                  textDecoration: 'none',
                  cursor: 'none',
                  transition: 'all 0.3s ease',
                  border: `1px solid rgba(255,255,255,0.08)`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${social.color}44`;
                  e.currentTarget.style.boxShadow = `0 0 30px ${social.color}22`;
                  e.currentTarget.style.transform = 'translateX(8px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                {/* Icon */}
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: `${social.color}15`,
                  border: `1px solid ${social.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: social.color,
                }}>
                  <social.icon size={18} />
                </div>
                <div>
                  <p style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    {social.label}
                  </p>
                  <p style={{ color: social.color, fontSize: '0.85rem', fontWeight: 500 }}>
                    {social.value}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div
              className="glass-bright animated-border"
              style={{ borderRadius: '20px', padding: '2rem', position: 'relative' }}
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '2rem 0', position: 'relative', zIndex: 1 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', color: '#ffffff', marginBottom: '1rem' }}>
                    <FiCheckCircle size={44} />
                  </div>
                  <h3 style={{ color: '#ffffff', fontFamily: 'Orbitron, sans-serif', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: 'rgba(136,146,164,0.8)', fontSize: '0.875rem' }}>
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative', zIndex: 1 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(136,146,164,0.7)', marginBottom: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Sreesankar S"
                      className="form-input"
                      style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '10px', fontSize: '0.9rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(136,146,164,0.7)', marginBottom: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="hello@example.com"
                      className="form-input"
                      style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '10px', fontSize: '0.9rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(136,146,164,0.7)', marginBottom: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      Message
                    </label>
                    <textarea
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project..."
                      rows={4}
                      className="form-input"
                      style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '10px', fontSize: '0.9rem', resize: 'none' }}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: sending ? 'rgba(255,255,255,0.1)' : '#ffffff',
                      color: sending ? 'rgba(255,255,255,0.5)' : '#000000',
                      border: 'none',
                      padding: '0.875rem',
                      borderRadius: '10px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: sending ? 'wait' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      letterSpacing: '0.04em',
                      fontFamily: 'Space Grotesk, sans-serif',
                    }}
                  >
                    {sending ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#ffffff', borderRadius: '50%' }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
