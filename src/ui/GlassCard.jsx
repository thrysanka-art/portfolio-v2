/**
 * GlassCard
 * Reusable glassmorphism card component.
 *
 * Props:
 *   children   — card content
 *   className  — extra Tailwind classes
 *   glowColor  — CSS color for hover glow (default: #00f5ff)
 *   hover      — enable lift+glow on hover (default: true)
 *
 * Usage:
 *   <GlassCard glowColor="#b400ff">
 *     <h3>Title</h3>
 *     <p>Description</p>
 *   </GlassCard>
 */
'use client';

import '@/src/styles/glass.css';

export default function GlassCard({
  children,
  className = '',
  glowColor = '#00f5ff',
  hover = true,
  style = {},
}) {
  return (
    <div
      className={`glass-card ${hover ? 'glass-card--hover' : ''} ${className}`}
      style={{ '--glow-color': glowColor, ...style }}
    >
      {/* Top shimmer line */}
      <div className="glass-card__shimmer" />
      {/* Content */}
      <div className="glass-card__content">{children}</div>
    </div>
  );
}
