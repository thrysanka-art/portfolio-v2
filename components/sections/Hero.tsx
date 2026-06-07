'use client';

import { useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Light ray parallax on scroll
    const onScroll = () => {
      const rays = heroRef.current?.querySelectorAll('.hero-ray');
      rays?.forEach((ray, i) => {
        const el = ray as HTMLElement;
        el.style.transform = `translateY(${window.scrollY * (0.08 + i * 0.04)}px) rotate(${(i * 35)}deg)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 1.5rem',
      }}
    >
      {/* Radial background glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.005) 40%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Light rays */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="hero-ray light-ray"
          style={{
            position: 'absolute',
            top: '-20%',
            left: `${20 + i * 20}%`,
            width: '2px',
            height: '140%',
            background: `linear-gradient(to bottom, transparent, ${['#ffffff', '#ffffff', '#ffffff', '#ffffff'][i]}06, transparent)`,
            transform: `rotate(${i * 15 - 20}deg)`,
            transformOrigin: 'top center',
            pointerEvents: 'none',
            zIndex: 1,
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '900px',
          width: '100%',
        }}
      >
        {/* Badge */}
        <motion.div variants={itemVariants}>
          <span
            className="glass"
            style={{
              display: 'inline-block',
              padding: '0.4rem 1.2rem',
              borderRadius: '50px',
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.12em',
              color: '#ffffff',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.25)',
            }}
          >
            ✦ Available for Opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="section-heading gradient-text"
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
            lineHeight: 1.05,
            marginBottom: '1.2rem',
            letterSpacing: '-0.02em',
          }}
        >
          Sreesankar S
        </motion.h1>

        {/* Typing animation */}
        <motion.div variants={itemVariants} style={{ marginBottom: '1.5rem' }}>
          <TypeAnimation
            sequence={[
              'AI & Robotics Engineer',
              2500,
              'Embedded Systems Developer',
              2500,
              'Python Programmer',
              2500,
              'Automation Enthusiast',
              2500,
            ]}
            speed={50}
            deletionSpeed={60}
            repeat={Infinity}
            style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
              color: 'var(--text-primary)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}
        >
          Passionate about building intelligent systems that combine AI, robotics, and IoT to solve real-world problems. Based in Ernakulam, Kerala, India.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button
            onClick={() => handleScroll('#projects')}
            style={{
              background: '#ffffff',
              color: '#000000',
              border: 'none',
              padding: '0.875rem 2.25rem',
              borderRadius: '50px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'none',
              letterSpacing: '0.04em',
              boxShadow: '0 0 20px rgba(255,255,255,0.15)',
              transition: 'all 0.3s ease',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.transform = 'translateY(-2px) scale(1.03)';
              (e.currentTarget).style.boxShadow = '0 0 30px rgba(255,255,255,0.3)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.transform = 'translateY(0) scale(1)';
              (e.currentTarget).style.boxShadow = '0 0 20px rgba(255,255,255,0.15)';
            }}
          >
            View Projects
          </button>

          <a
            href="/resume.pdf"
            download="Sreesankar_S_Resume.pdf"
            style={{
              display: 'inline-block',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'rgba(255,255,255,0.03)',
              padding: '0.875rem 2.25rem',
              borderRadius: '50px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'none',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.background = 'rgba(255,255,255,0.08)';
              (e.currentTarget).style.boxShadow = '0 0 25px rgba(255,255,255,0.15)';
              (e.currentTarget).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.background = 'rgba(255,255,255,0.03)';
              (e.currentTarget).style.boxShadow = 'none';
              (e.currentTarget).style.transform = 'translateY(0)';
            }}
          >
            Download Resume
          </a>

          <button
            onClick={() => handleScroll('#contact')}
            style={{
              color: 'rgba(240,244,255,0.7)',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              padding: '0.875rem 2.25rem',
              borderRadius: '50px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'none',
              letterSpacing: '0.04em',
              transition: 'all 0.3s ease',
              fontFamily: 'Space Grotesk, sans-serif',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget).style.color = '#fff';
              (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.25)';
              (e.currentTarget).style.background = 'rgba(255,255,255,0.07)';
              (e.currentTarget).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget).style.color = 'rgba(240,244,255,0.7)';
              (e.currentTarget).style.borderColor = 'rgba(255,255,255,0.1)';
              (e.currentTarget).style.background = 'rgba(255,255,255,0.03)';
              (e.currentTarget).style.transform = 'translateY(0)';
            }}
          >
            Contact Me
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
        >
          <span style={{ fontSize: '0.7rem', color: 'rgba(136,146,164,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(to bottom, #ffffff, transparent)',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
