'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCpu, FiTerminal, FiZap, FiSliders } from 'react-icons/fi';

const cards = [
  {
    icon: FiTerminal,
    title: 'AI Development',
    desc: 'Building intelligent systems using Python, NLP, and Machine Learning. Focused on extractive summarization, text processing, and model integration.',
    color: '#ffffff',
    delay: 0,
  },
  {
    icon: FiCpu,
    title: 'Robotics',
    desc: 'Designing autonomous systems combining sensors, actuators, and control algorithms. Experienced with microcontroller-based robotic platforms.',
    color: '#ffffff',
    delay: 0.1,
  },
  {
    icon: FiZap,
    title: 'Embedded Systems',
    desc: 'Developing firmware with Arduino, ESP32, and C++. Hands-on with sensor integration, real-time control, and hardware-software interfaces.',
    color: '#ffffff',
    delay: 0.2,
  },
  {
    icon: FiSliders,
    title: 'Automation',
    desc: 'Creating real-world automation solutions that bridge IoT devices, AI processing, and physical actuators for intelligent, responsive systems.',
    color: '#ffffff',
    delay: 0.3,
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 8rem) 1.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: '-20%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(ellipse, rgba(180,0,255,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          transform: 'translateY(-50%)',
        }}
      />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#ffffff',
            fontWeight: 500,
          }}>
            Who I Am
          </span>
          <h2
            className="section-heading gradient-text-static"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              marginTop: '0.75rem',
              marginBottom: '1rem',
            }}
          >
            About Me
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            maxWidth: '580px',
            margin: '0 auto',
            lineHeight: 1.7,
            fontSize: '1rem',
          }}>
            Currently pursuing a Diploma in AI & Robotics, I&apos;m passionate about building intelligent systems that combine cutting-edge AI with real-world robotics and IoT.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="glass-bright animated-border"
              style={{
                borderRadius: '20px',
                padding: '2rem 1.75rem',
                cursor: 'none',
                position: 'relative',
                overflow: 'visible',
              }}
            >
              {/* Icon */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3 + card.delay * 2, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
                style={{
                  marginBottom: '1.25rem',
                  display: 'block',
                  color: card.color,
                }}
              >
                <card.icon size={36} />
              </motion.div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: card.color,
                  marginBottom: '0.75rem',
                  textShadow: `0 0 20px ${card.color}55`,
                }}
              >
                {card.title}
              </h3>

              {/* Desc */}
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.875rem',
                lineHeight: 1.7,
              }}>
                {card.desc}
              </p>

              {/* Bottom accent */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '10%',
                  right: '10%',
                  height: '1px',
                  background: `linear-gradient(to right, transparent, ${card.color}55, transparent)`,
                  borderRadius: '1px',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
