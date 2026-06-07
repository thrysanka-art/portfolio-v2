'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFileText, FiCpu, FiUser, FiShield, FiEye, FiActivity } from 'react-icons/fi';

const projects = [
  {
    title: 'AI-Powered Food Freshness & Quality Detection System',
    description: 'Computer vision-based quality inspection system capable of detecting freshness levels, spoilage indicators, and quality defects in fruits and vegetables in real time.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'PyTorch', 'Streamlit', 'Deep Learning'],
    icon: FiActivity,
    color: '#ffffff',
    gradientFrom: 'rgba(255,255,255,0.03)',
    gradientTo: 'rgba(255,255,255,0.01)',
    github: 'https://github.com/thrysanka-art',
  },
  {
    title: 'Real-Time Content Moderation System',
    description: 'AI-powered content moderation system capable of automatically detecting and classifying toxic, abusive, hateful, and inappropriate text content in real time to filter harmful content.',
    tech: ['Python', 'NLP', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Streamlit'],
    icon: FiShield,
    color: '#ffffff',
    gradientFrom: 'rgba(255,255,255,0.03)',
    gradientTo: 'rgba(255,255,255,0.01)',
    github: 'https://github.com/thrysanka-art',
  },
  {
    title: 'Car Damage Detection System',
    description: 'AI-powered computer vision system that analyzes vehicle images to automatically identify and classify vehicle damage like dents and scratches for insurance and repair assessment.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'Streamlit', 'NumPy'],
    icon: FiEye,
    color: '#ffffff',
    gradientFrom: 'rgba(255,255,255,0.03)',
    gradientTo: 'rgba(255,255,255,0.01)',
    github: 'https://github.com/thrysanka-art',
  },
  {
    title: 'Legal Document Summarizer',
    description: 'Python NLP system that automatically summarizes legal PDFs using extractive summarization techniques. Reduces lengthy legal documents to concise, actionable summaries.',
    tech: ['Python', 'NLP', 'PDF Processing', 'NLTK', 'spaCy'],
    icon: FiFileText,
    color: '#ffffff',
    gradientFrom: 'rgba(255,255,255,0.03)',
    gradientTo: 'rgba(255,255,255,0.01)',
    github: 'https://github.com/thrysanka-art',
  },
  {
    title: 'Smart Fire Extinguisher',
    description: 'ESP32-CAM based embedded system for automated fire detection and suppression. Uses computer vision and thermal sensors to detect fires and trigger suppression mechanisms.',
    tech: ['ESP32-CAM', 'C++', 'Arduino', 'Computer Vision', 'Sensors'],
    icon: FiCpu,
    color: '#ffffff',
    gradientFrom: 'rgba(255,255,255,0.03)',
    gradientTo: 'rgba(255,255,255,0.01)',
    github: 'https://github.com/thrysanka-art',
  },
  {
    title: 'Touch Activated Personal Assistant',
    description: 'Sensor-driven microcontroller personal assistant interface that responds to capacitive touch inputs. Provides voice feedback and executes commands via integrated peripherals.',
    tech: ['Arduino', 'C++', 'Capacitive Touch', 'Sensors', 'IoT'],
    icon: FiUser,
    color: '#ffffff',
    gradientFrom: 'rgba(255,255,255,0.03)',
    gradientTo: 'rgba(255,255,255,0.01)',
    github: 'https://github.com/thrysanka-art',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      cardRef.current.style.boxShadow = 'none';
    }
  };

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="animated-border"
        style={{
          borderRadius: '20px',
          padding: '2rem',
          cursor: 'none',
          background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.08)',
          transition: 'transform 0.15s ease, box-shadow 0.3s ease',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 20px 60px ${project.color}22, 0 0 0 1px ${project.color}33`;
        }}
      >
        {/* Top glow line */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background: `linear-gradient(to right, transparent, ${project.color}88, transparent)`,
        }} />

        {/* Icon + Number */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <span style={{ color: project.color }}>
            <project.icon size={36} />
          </span>
          <span style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '2.5rem',
            fontWeight: 800,
            color: `${project.color}18`,
            lineHeight: 1,
          }}>
            0{index + 1}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '1.1rem',
          fontWeight: 600,
          color: project.color,
          marginBottom: '0.75rem',
          textShadow: `0 0 20px ${project.color}44`,
        }}>
          {project.title}
        </h3>

        {/* Desc */}
        <p style={{
          color: 'rgba(136,146,164,0.85)',
          fontSize: '0.875rem',
          lineHeight: 1.7,
          flex: 1,
          marginBottom: '1.5rem',
        }}>
          {project.description}
        </p>

        {/* Tech Stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                padding: '0.25rem 0.75rem',
                borderRadius: '50px',
                fontSize: '0.72rem',
                fontWeight: 500,
                background: `${project.color}12`,
                border: `1px solid ${project.color}30`,
                color: project.color,
                letterSpacing: '0.03em',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'rgba(240,244,255,0.6)',
              textDecoration: 'none',
              fontSize: '0.82rem',
              fontWeight: 500,
              transition: 'color 0.2s',
              cursor: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget).style.color = project.color}
            onMouseLeave={(e) => (e.currentTarget).style.color = 'rgba(240,244,255,0.6)'}
          >
            <FiGithub size={15} /> GitHub
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'rgba(240,244,255,0.6)',
              textDecoration: 'none',
              fontSize: '0.82rem',
              fontWeight: 500,
              transition: 'color 0.2s',
              cursor: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget).style.color = project.color}
            onMouseLeave={(e) => (e.currentTarget).style.color = 'rgba(240,244,255,0.6)'}
          >
            <FiExternalLink size={15} /> Live
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="projects"
      style={{
        padding: 'clamp(5rem, 12vw, 8rem) 1.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#ffffff', fontWeight: 500 }}>
            What I&apos;ve Built
          </span>
          <h2
            className="section-heading"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              marginTop: '0.75rem',
              background: 'linear-gradient(135deg, #ffffff, #a3a3a3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Projects
          </h2>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
