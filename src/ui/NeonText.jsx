/**
 * NeonText
 * Animated gradient glowing text component.
 *
 * Props:
 *   children  — text content
 *   as        — HTML tag: 'h1'|'h2'|'h3'|'p'|'span' (default: 'span')
 *   variant   — 'primary' (cyan→purple) | 'fire' (pink→orange) | 'matrix' (green→cyan)
 *   shine     — enable animated shine sweep (default: true)
 *   className — extra classes
 *
 * Usage:
 *   <NeonText as="h1" variant="primary">Sreesankar S</NeonText>
 *   <NeonText variant="fire" shine={false}>Projects</NeonText>
 */
'use client';

import '@/src/styles/glass.css';

const TAG_MAP = {
  h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', p: 'p', span: 'span',
};

const VARIANTS = {
  primary: 'neon-text--primary',
  fire:    'neon-text--fire',
  matrix:  'neon-text--matrix',
};

export default function NeonText({
  children,
  as = 'span',
  variant = 'primary',
  shine = true,
  className = '',
  style = {},
}) {
  const Tag = TAG_MAP[as] || 'span';
  return (
    <Tag
      className={`neon-text ${VARIANTS[variant] || VARIANTS.primary} ${shine ? 'neon-text--shine' : ''} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
