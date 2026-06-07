'use client';

import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

interface Particle {
  sourceNode: number;
  targetNode: number;
  progress: number;
  speed: number;
}

const COLORS = ['#ffffff', '#e5e5e5', '#a3a3a3', '#737373', '#d4d4d4'];

export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Create nodes
    const nodeCount = Math.min(70, Math.floor((width * height) / 18000));
    const nodes: Node[] = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        vz: (Math.random() - 0.5) * 0.005,
        radius: Math.random() * 3 + 1.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    // Create particles
    const particles: Particle[] = [];
    for (let i = 0; i < 30; i++) {
      particles.push({
        sourceNode: Math.floor(Math.random() * nodeCount),
        targetNode: Math.floor(Math.random() * nodeCount),
        progress: Math.random(),
        speed: Math.random() * 0.003 + 0.001,
      });
    }

    const connectionThreshold = Math.min(width, height) * 0.2;
    let offX = 0;
    let offY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', onResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle camera parallax from mouse
      const targetOffX = (mouseRef.current.x - width / 2) * 0.02;
      const targetOffY = (mouseRef.current.y - height / 2) * 0.02;
      offX += (targetOffX - offX) * 0.05;
      offY += (targetOffY - offY) * 0.05;

      ctx.save();
      ctx.translate(offX, offY);

      // Update and draw nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        node.z += node.vz;
        node.pulse += node.pulseSpeed;

        if (node.x < -50) node.x = width + 50;
        if (node.x > width + 50) node.x = -50;
        if (node.y < -50) node.y = height + 50;
        if (node.y > height + 50) node.y = -50;
        if (node.z < 0.3) { node.z = 0.3; node.vz *= -1; }
        if (node.z > 2.3) { node.z = 2.3; node.vz *= -1; }
      });

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionThreshold) {
            const alpha = (1 - dist / connectionThreshold) * 0.35;
            const avgZ = (nodes[i].z + nodes[j].z) / 2;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            grad.addColorStop(0, nodes[i].color + Math.floor(alpha * avgZ * 255).toString(16).padStart(2, '0'));
            grad.addColorStop(1, nodes[j].color + Math.floor(alpha * avgZ * 255).toString(16).padStart(2, '0'));
            ctx.strokeStyle = grad;
            ctx.lineWidth = avgZ * 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles on edges
      particles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress >= 1) {
          p.progress = 0;
          p.sourceNode = p.targetNode;
          p.targetNode = Math.floor(Math.random() * nodeCount);
        }
        const src = nodes[p.sourceNode];
        const tgt = nodes[p.targetNode];
        const px = src.x + (tgt.x - src.x) * p.progress;
        const py = src.y + (tgt.y - src.y) * p.progress;
        const z = src.z + (tgt.z - src.z) * p.progress;
        ctx.beginPath();
        ctx.arc(px, py, z * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = src.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = src.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulseFactor = 1 + Math.sin(node.pulse) * 0.3;
        const r = node.radius * node.z * pulseFactor;

        // Outer glow
        const grd = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 4);
        grd.addColorStop(0, node.color + 'aa');
        grd.addColorStop(1, node.color + '00');
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = 16;
        ctx.shadowColor = node.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.restore();
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="neural-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        opacity: 0.55,
        pointerEvents: 'none',
      }}
    />
  );
}
