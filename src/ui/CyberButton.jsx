/**
 * CyberButton
 * Neon-bordered futuristic button with glow + scale on hover.
 *
 * Props:
 *   children   — button label
 *   onClick    — click handler
 *   variant    — 'primary' | 'secondary' | 'ghost' (default: 'primary')
 *   href       — if provided, renders as <a> tag
 *   className  — extra classes
 *
 * Usage:
 *   <CyberButton variant="primary" onClick={() => {}}>
 *     View Projects
 *   </CyberButton>
 *   <CyberButton href="https://github.com/..." variant="ghost">
 *     GitHub
 *   </CyberButton>
 */
'use client';

import '@/src/styles/glass.css';

export default function CyberButton({
  children,
  onClick,
  variant = 'primary',
  href,
  className = '',
  disabled = false,
  type = 'button',
}) {
  const cls = `cyber-btn cyber-btn--${variant} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        <span className="cyber-btn__text">{children}</span>
        <span className="cyber-btn__glow" />
      </a>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="cyber-btn__text">{children}</span>
      <span className="cyber-btn__glow" />
    </button>
  );
}
