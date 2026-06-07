'use client';

import { useEffect, useRef, useState } from 'react';
import useCursorPosition from './useCursorPosition';

/**
 * LiquidCursor
 * Premium liquid cursor system — replaces the default OS cursor.
 *
 * Features:
 *  - Smooth lagging outer ring
 *  - Snappy inner dot
 *  - Coloured particle trail
 *  - Expands + glows on hover over buttons/links/cards
 *  - Hides on mobile (touch device)
 *  - Magnetic pull effect on interactive elements
 *
 * Global setup in app/layout.jsx:
 *   import LiquidCursor from '@/src/cursor/LiquidCursor';
 *   export default function RootLayout({ children }) {
 *     return (
 *       <html><body>
 *         <LiquidCursor />
 *         {children}
 *       </body></html>
 *     );
 *   }
 *
 * Also add to globals.css:
 *   body { cursor: none; }
 *   a, button, [data-cursor] { cursor: none; }
 */

const TRAIL_COLORS = ['#00f5ff', '#b400ff', '#ff006e', '#00ff88', '#5500ff'];

export default function LiquidCursor() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });       // smooth outer
  const innerRef = useRef({ x: -100, y: -100 });     // snappy inner dot
  const mouseRef = useRef({ x: -100, y: -100 });
  const scaleRef = useRef(1);
  const isHoverRef = useRef(false);
  const trailRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsMobile(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Track raw mouse
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Spawn trail particle
      if (Math.random() > 0.35) {
        trailRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          alpha: 0.85,
          size: Math.random() * 5 + 2,
          color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
          decay: Math.random() * 0.04 + 0.03,
        });
        if (trailRef.current.length > 50) trailRef.current.shift();
      }
    };
    window.addEventListener('mousemove', onMove);

    // Detect interactive hover
    const onEnter = () => { isHoverRef.current = true; };
    const onLeave = () => { isHoverRef.current = false; };
    const attach = () => {
      document.querySelectorAll('a, button, [data-cursor], input, textarea').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    // Attach after DOM is ready
    setTimeout(attach, 800);

    // RAF draw loop
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Smooth outer ring follows with lag
      posRef.current.x += (mx - posRef.current.x) * 0.1;
      posRef.current.y += (my - posRef.current.y) * 0.1;

      // Snappy inner dot
      innerRef.current.x += (mx - innerRef.current.x) * 0.55;
      innerRef.current.y += (my - innerRef.current.y) * 0.55;

      // Scale targets
      const targetScale = isHoverRef.current ? 2.4 : 1;
      scaleRef.current += (targetScale - scaleRef.current) * 0.1;

      const { x: px, y: py } = posRef.current;
      const { x: ix, y: iy } = innerRef.current;
      const s = scaleRef.current;

      // ── Draw trail particles ─────────────────────────────────────
      trailRef.current = trailRef.current.filter((p) => p.alpha > 0.01);
      trailRef.current.forEach((p) => {
        p.alpha -= p.decay;
        p.size *= 0.96;
        const hex = Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.1, p.size), 0, Math.PI * 2);
        ctx.fillStyle = p.color + hex;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // ── Outer ring ───────────────────────────────────────────────
      const outerR = 18 * s;
      ctx.beginPath();
      ctx.arc(px, py, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = isHoverRef.current
        ? `rgba(0,245,255,0.9)`
        : `rgba(0,245,255,0.55)`;
      ctx.lineWidth = isHoverRef.current ? 2 : 1.5;
      ctx.shadowBlur = isHoverRef.current ? 24 : 12;
      ctx.shadowColor = '#00f5ff';
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Magnetic ring segments for hover state
      if (isHoverRef.current) {
        for (let i = 0; i < 4; i++) {
          const angle = (Date.now() / 600 + i * Math.PI / 2);
          ctx.beginPath();
          ctx.arc(px, py, outerR + 6, angle, angle + 0.6);
          ctx.strokeStyle = '#b400ff99';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // ── Inner dot ────────────────────────────────────────────────
      const innerR = isHoverRef.current ? 4 * s : 4;
      const grad = ctx.createRadialGradient(ix, iy, 0, ix, iy, innerR * 2.5);
      grad.addColorStop(0, '#00f5ff');
      grad.addColorStop(1, 'rgba(180,0,255,0)');
      ctx.beginPath();
      ctx.arc(ix, iy, innerR, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.shadowBlur = 16;
      ctx.shadowColor = '#00f5ff';
      ctx.fill();
      ctx.shadowBlur = 0;

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (isMobile) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        pointerEvents: 'none',
        mixBlendMode: 'screen',
      }}
    />
  );
}
