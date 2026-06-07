'use client';

import { useEffect, useRef } from 'react';

/**
 * ParticleSystem
 * Interactive WebGL particle engine — 150 particles form a futuristic
 * AI-style network grid. Particles repel from cursor and reconnect.
 *
 * Usage in Hero section:
 *   import ParticleSystem from '@/src/three/Particles/ParticleSystem';
 *   <section style={{ position: 'relative' }}>
 *     <ParticleSystem />
 *     <div style={{ position: 'relative', zIndex: 1 }}>Your content</div>
 *   </section>
 */
const PARTICLE_COUNT = 150;
const CONNECTION_DIST = 130;
const CURSOR_REPEL_DIST = 100;
const REPEL_STRENGTH = 2.5;
const NEON_COLORS = ['#00f5ff', '#b400ff', '#00ff88', '#ff006e'];

export default function ParticleSystem({ opacity = 0.55 }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    // ── Build particles ───────────────────────────────────────────
    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const color = NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)];
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseVx: 0,
        baseVy: 0,
        r: Math.random() * 2.5 + 1,
        color,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.025 + 0.01,
      };
    });
    // Store base velocities
    particles.forEach((p) => { p.baseVx = p.vx; p.baseVy = p.vy; });

    // Mouse
    const onMove = (e) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', onMove);

    // Resize
    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', onResize);

    // ── Draw loop ─────────────────────────────────────────────────
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update positions
      particles.forEach((p) => {
        p.pulse += p.pulseSpeed;

        // Cursor repel
        const dx = p.x - mx;
        const dy = p.y - my;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < CURSOR_REPEL_DIST && d > 0) {
          const force = (CURSOR_REPEL_DIST - d) / CURSOR_REPEL_DIST;
          p.vx += (dx / d) * force * REPEL_STRENGTH * 0.06;
          p.vy += (dy / d) * force * REPEL_STRENGTH * 0.06;
        }

        // Dampen toward base velocity
        p.vx += (p.baseVx - p.vx) * 0.02;
        p.vy += (p.baseVy - p.vy) * 0.02;

        // Clamp speed
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 3) { p.vx *= 3 / speed; p.vy *= 3 / speed; }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, a.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'));
            grad.addColorStop(1, b.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'));
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        const pulse = 1 + Math.sin(p.pulse) * 0.25;
        const r = p.r * pulse;

        // Glow aura
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
        grd.addColorStop(0, p.color + 'cc');
        grd.addColorStop(1, p.color + '00');
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity,
      }}
    />
  );
}
