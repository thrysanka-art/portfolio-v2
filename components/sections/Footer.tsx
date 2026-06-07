'use client';

import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        padding: '2.5rem 1.5rem',
        borderTop: '1px solid transparent',
        background: 'rgba(9, 9, 11, 0.8)',
      }}
    >
      {/* Glowing top line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '15%',
          right: '15%',
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05), transparent)',
        }}
      />

      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        {/* Name + Role */}
        <div>
          <p
            className="gradient-text-static section-heading"
            style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.2rem' }}
          >
            Sreesankar S
          </p>
          <p style={{ color: 'rgba(136,146,164,0.55)', fontSize: '0.78rem' }}>
            AI & Robotics Engineer · Ernakulam, Kerala
          </p>
        </div>

        {/* Icons */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {[
            { icon: FiMail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=sreesankar6181@gmail.com', color: '#ffffff' },
            { icon: FiLinkedin, href: 'https://linkedin.com/in/2sreesankars', color: '#ffffff' },
            { icon: FiGithub, href: 'https://github.com/thrysanka-art', color: '#ffffff' },
          ].map(({ icon: Icon, href, color }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `${color}12`,
                border: `1px solid ${color}25`,
                color: color,
                textDecoration: 'none',
                cursor: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.background = `${color}25`;
                (e.currentTarget).style.boxShadow = `0 0 18px ${color}44`;
                (e.currentTarget).style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.background = `${color}12`;
                (e.currentTarget).style.boxShadow = 'none';
                (e.currentTarget).style.transform = 'translateY(0)';
              }}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p style={{ color: 'rgba(136,146,164,0.4)', fontSize: '0.75rem' }}>
          © {new Date().getFullYear()} Sreesankar S. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
