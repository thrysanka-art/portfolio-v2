'use client';

import { useEffect, useRef } from 'react';

// Number of snake body segments
const SEGMENTS = 22;
// Colours cycle along the snake body (head → tail)
const SNAKE_COLORS = ['#ffffff', '#f5f5f5', '#e5e5e5', '#d4d4d4', '#a3a3a3', '#737373'];

export default function LiquidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  // Each segment is {x, y}
  const segmentsRef = useRef(
    Array.from({ length: SEGMENTS }, () => ({ x: -200, y: -200 }))
  );
  const mouseRef = useRef({ x: -200, y: -200 });
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);

    // Hover detection
    const onEnter = () => { isHoveringRef.current = true; };
    const onLeave = () => { isHoveringRef.current = false; };
    const attach = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    setTimeout(attach, 800);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const segs = segmentsRef.current;
      const hover = isHoveringRef.current;

      // Head snaps instantly to mouse position for click accuracy
      segs[0].x = mouseRef.current.x;
      segs[0].y = mouseRef.current.y;

      // Each segment chases the one ahead of it with lag for liquid trail
      for (let i = 1; i < SEGMENTS; i++) {
        segs[i].x += (segs[i - 1].x - segs[i].x) * 0.28;
        segs[i].y += (segs[i - 1].y - segs[i].y) * 0.28;
      }

      // Draw connecting line between segments first (glow tube)
      ctx.beginPath();
      ctx.moveTo(segs[0].x, segs[0].y);
      for (let i = 1; i < SEGMENTS; i++) {
        const mx = (segs[i - 1].x + segs[i].x) / 2;
        const my = (segs[i - 1].y + segs[i].y) / 2;
        ctx.quadraticCurveTo(segs[i - 1].x, segs[i - 1].y, mx, my);
      }
      // Gradient tube along the snake
      const tubeGrad = ctx.createLinearGradient(
        segs[0].x, segs[0].y,
        segs[SEGMENTS - 1].x, segs[SEGMENTS - 1].y
      );
      tubeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      tubeGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.4)');
      tubeGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = tubeGrad;
      ctx.lineWidth = hover ? 3.5 : 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = hover ? 20 : 12;
      ctx.shadowColor = '#ffffff';
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Draw each segment as a glowing dot
      for (let i = 0; i < SEGMENTS; i++) {
        const t = i / (SEGMENTS - 1); // 0 = head, 1 = tail
        const radius = hover
          ? (1 - t) * 8 + 2
          : (1 - t) * 6 + 1.5;

        // Pick colour interpolated along body
        const colorIdx = Math.min(
          Math.floor(t * SNAKE_COLORS.length),
          SNAKE_COLORS.length - 1
        );
        const color = SNAKE_COLORS[colorIdx];
        const alpha = 1 - t * 0.8;

        // Glow halo
        const grd = ctx.createRadialGradient(
          segs[i].x, segs[i].y, 0,
          segs[i].x, segs[i].y, radius * 3
        );
        grd.addColorStop(0, color + Math.floor(alpha * 200).toString(16).padStart(2, '0'));
        grd.addColorStop(1, color + '00');
        ctx.beginPath();
        ctx.arc(segs[i].x, segs[i].y, radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(segs[i].x, segs[i].y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
        ctx.shadowBlur = i === 0 ? 18 : 8;
        ctx.shadowColor = color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Head eye — bright white dot at exact mouse pos
      const headR = hover ? 5 : 3.5;
      const eyeGrd = ctx.createRadialGradient(
        segs[0].x, segs[0].y, 0,
        segs[0].x, segs[0].y, headR
      );
      eyeGrd.addColorStop(0, '#ffffff');
      eyeGrd.addColorStop(1, '#ffffff');
      ctx.beginPath();
      ctx.arc(segs[0].x, segs[0].y, headR, 0, Math.PI * 2);
      ctx.fillStyle = eyeGrd;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#ffffff';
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

  return (
    <canvas
      ref={canvasRef}
      id="custom-cursor"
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
