'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiSearch, FiBookOpen, FiAward, FiBook } from 'react-icons/fi';

const experiences = [
  {
    role: 'MLB Operator',
    company: 'Tata Electronics System Solutions',
    year: '2024',
    desc: 'Operated multi-layer board assembly systems in a high-precision electronics manufacturing environment. Maintained quality standards for PCB assembly processes.',
    color: '#ffffff',
    icon: FiBriefcase,
    side: 'right',
  },
  {
    role: 'Quality Assurance Operator',
    company: 'Agney Polysoft India Pvt Ltd',
    year: '2022',
    desc: 'Conducted quality inspections and verification of plastic components. Ensured product compliance with manufacturing specifications and standards.',
    color: '#ffffff',
    icon: FiSearch,
    side: 'left',
  },
];

const education = [
  {
    degree: 'Diploma in Artificial Intelligence & Robotics',
    institution: 'iHub School of Learning',
    year: 'Ongoing',
    color: '#ffffff',
    icon: FiBookOpen,
  },
  {
    degree: 'Diploma in Plastics Engineering',
    institution: 'CIPET Kochi',
    year: '2022',
    color: '#ffffff',
    icon: FiAward,
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'GVHSS Thrikkakara',
    year: '2020',
    color: '#ffffff',
    icon: FiBook,
  },
];

function TimelineEntry({
  title,
  subtitle,
  year,
  desc,
  color,
  icon: IconComponent,
  index,
}: {
  title: string;
  subtitle: string;
  year: string;
  desc?: string;
  color: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        justifyContent: isLeft ? 'flex-end' : 'flex-start',
        paddingLeft: isLeft ? '0' : 'calc(50% + 2rem)',
        paddingRight: isLeft ? 'calc(50% + 2rem)' : '0',
        marginBottom: '2.5rem',
        position: 'relative',
      }}
    >
      {/* Center dot */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '1.5rem',
          transform: 'translate(-50%, 0)',
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 15px ${color}, 0 0 30px ${color}55`,
          zIndex: 2,
        }}
      />

      <div
        className="glass-bright animated-border"
        style={{
          borderRadius: '16px',
          padding: '1.5rem',
          maxWidth: '380px',
          width: '100%',
          cursor: 'default',
          borderLeft: `2px solid ${color}44`,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <span style={{ color: color, display: 'flex', alignItems: 'center' }}><IconComponent size={20} /></span>
          <div>
            <h3 style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: color,
              marginBottom: '0.2rem',
            }}>
              {title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 500 }}>
              {subtitle}
            </p>
          </div>
        </div>

        {/* Year badge */}
        <span style={{
          display: 'inline-block',
          padding: '0.2rem 0.75rem',
          borderRadius: '50px',
          fontSize: '0.72rem',
          fontWeight: 600,
          background: `${color}15`,
          border: `1px solid ${color}30`,
          color: color,
          marginBottom: desc ? '0.75rem' : 0,
          letterSpacing: '0.05em',
        }}>
          {year}
        </span>

        {desc && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.65 }}>
            {desc}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 8rem) 1.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#ffffff', fontWeight: 500 }}>
            Career Path
          </span>
          <h2
            className="section-heading gradient-text-static"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginTop: '0.75rem', marginBottom: '3rem' }}
          >
            Experience
          </h2>

          {/* Timeline */}
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                bottom: 0,
                width: '1px',
                background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05), transparent)',
                transform: 'translateX(-50%)',
                transformOrigin: 'top',
              }}
            />

            {experiences.map((exp, i) => (
              <TimelineEntry
                key={exp.company}
                title={exp.role}
                subtitle={exp.company}
                year={exp.year}
                desc={exp.desc}
                color={exp.color}
                icon={exp.icon}
                index={i}
              />
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#ffffff', fontWeight: 500 }}>
            Academic Background
          </span>
          <h2
            className="section-heading"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              marginTop: '0.75rem',
              marginBottom: '3rem',
              background: 'linear-gradient(135deg, #ffffff, #a3a3a3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Education
          </h2>

          <div style={{ position: 'relative' }}>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                bottom: 0,
                width: '1px',
                background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05), transparent)',
                transform: 'translateX(-50%)',
                transformOrigin: 'top',
              }}
            />

            {education.map((edu, i) => (
              <TimelineEntry
                key={edu.institution}
                title={edu.degree}
                subtitle={edu.institution}
                year={edu.year}
                color={edu.color}
                icon={edu.icon}
                index={i}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-entry { padding-left: 2rem !important; padding-right: 0 !important; justify-content: flex-start !important; }
        }
      `}</style>
    </section>
  );
}
