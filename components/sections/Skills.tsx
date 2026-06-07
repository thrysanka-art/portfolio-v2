'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiTerminal, FiCode, FiCpu, FiActivity, FiFileText, FiServer, FiBarChart2, FiGitBranch, FiEye, FiLayers, FiMessageSquare } from 'react-icons/fi';

interface Skill {
  name: string;
  level: number;
  color: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
}

const skills: Skill[] = [
  { name: 'Python', level: 85, color: '#ffffff', icon: FiTerminal },
  { name: 'AI & Machine Learning', level: 82, color: '#ffffff', icon: FiActivity },
  { name: 'Deep Learning', level: 78, color: '#ffffff', icon: FiLayers },
  { name: 'Computer Vision', level: 75, color: '#ffffff', icon: FiEye },
  { name: 'Generative AI & LLMs', level: 80, color: '#ffffff', icon: FiMessageSquare },
  { name: 'Embedded Systems', level: 80, color: '#ffffff', icon: FiServer },
  { name: 'Robotics', level: 78, color: '#ffffff', icon: FiCpu },
  { name: 'Git / GitHub', level: 75, color: '#ffffff', icon: FiGitBranch },
];

const techStack = [
  { name: 'AI & Machine Learning', color: '#ffffff' },
  { name: 'Machine Learning (Scikit-learn)', color: '#e5e5e5' },
  { name: 'Deep Learning (TensorFlow / PyTorch)', color: '#d4d4d4' },
  { name: 'Computer Vision (OpenCV, YOLO)', color: '#a3a3a3' },
  { name: 'Generative AI & LLMs', color: '#737373' },
  { name: 'Prompt Engineering', color: '#ffffff' },
  { name: 'AI Agents & Agentic Workflows', color: '#e5e5e5' },
  { name: 'RAG (Retrieval-Augmented Generation)', color: '#d4d4d4' },
  { name: 'Model Deployment (FastAPI, Flask)', color: '#a3a3a3' },
  { name: 'Python', color: '#737373' },
  { name: 'C++', color: '#ffffff' },
  { name: 'Arduino', color: '#e5e5e5' },
  { name: 'ESP32', color: '#d4d4d4' },
  { name: 'IoT', color: '#a3a3a3' },
  { name: 'Sensors', color: '#737373' },
  { name: 'Linux', color: '#ffffff' },
  { name: 'Power BI', color: '#e5e5e5' },
  { name: 'GitHub', color: '#d4d4d4' },
];

const CIRCUMFERENCE = 2 * Math.PI * 45;

function RadialBar({ skill, inView }: { skill: Skill; inView: boolean }) {
  const dashOffset = CIRCUMFERENCE - (skill.level / 100) * CIRCUMFERENCE;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem',
        cursor: 'none',
      }}
    >
      <div style={{ position: 'relative', width: '110px', height: '110px' }}>
        <svg width="110" height="110" viewBox="0 0 110 110">
          {/* Track */}
          <circle
            cx="55"
            cy="55"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          {/* Progress */}
          <circle
            cx="55"
            cy="55"
            r="45"
            fill="none"
            stroke={skill.color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={inView ? dashOffset : CIRCUMFERENCE}
            className="progress-ring"
            style={{
              transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
              filter: `drop-shadow(0 0 8px ${skill.color}88)`,
            }}
          />
        </svg>
        {/* Center content */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px',
            color: skill.color,
          }}
        >
          <skill.icon size={22} />
          <span style={{ fontSize: '0.8rem', color: skill.color, fontWeight: 600 }}>
            {skill.level}%
          </span>
        </div>
      </div>
      <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 500, textAlign: 'center' }}>
        {skill.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 8rem) 1.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(0,245,255,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
        transform: 'translateY(-50%)',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#ffffff', fontWeight: 500 }}>
            Technical Proficiency
          </span>
          <h2
            className="section-heading gradient-text-static"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginTop: '0.75rem' }}
          >
            Skills
          </h2>
        </motion.div>

        {/* Radial Charts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem',
          }}
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              whileHover={{ scale: 1.1 }}
            >
              <RadialBar skill={skill} inView={inView} />
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <p style={{
            textAlign: 'center',
            color: 'rgba(136,146,164,0.6)',
            fontSize: '0.78rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}>
            Technology Stack
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center',
            }}
          >
            {techStack.map((tech, i) => (
              <motion.span
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.05 }}
                whileHover={{ scale: 1.1, y: -3 }}
                style={{
                  padding: '0.4rem 1rem',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  background: `${tech.color}15`,
                  border: `1px solid ${tech.color}40`,
                  color: tech.color,
                  cursor: 'none',
                  transition: 'all 0.2s',
                  boxShadow: `0 0 0 0 ${tech.color}`,
                  letterSpacing: '0.04em',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.boxShadow = `0 0 20px ${tech.color}44`;
                  (e.currentTarget).style.background = `${tech.color}25`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.boxShadow = 'none';
                  (e.currentTarget).style.background = `${tech.color}15`;
                }}
              >
                {tech.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
