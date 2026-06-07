/**
 * useCursorPosition
 * Tracks mouse position with optional smoothing.
 *
 * Usage:
 *   import useCursorPosition from '@/src/cursor/useCursorPosition';
 *   const { x, y, smoothX, smoothY } = useCursorPosition();
 */
'use client';

import { useState, useEffect, useRef } from 'react';

export default function useCursorPosition(smoothFactor = 0.12) {
  const [raw, setRaw] = useState({ x: -100, y: -100 });
  const [smooth, setSmooth] = useState({ x: -100, y: -100 });
  const rafRef = useRef(null);
  const rawRef = useRef({ x: -100, y: -100 });
  const smoothRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => {
      rawRef.current = { x: e.clientX, y: e.clientY };
      setRaw({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove);

    const lerp = () => {
      const dx = rawRef.current.x - smoothRef.current.x;
      const dy = rawRef.current.y - smoothRef.current.y;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        smoothRef.current = {
          x: smoothRef.current.x + dx * smoothFactor,
          y: smoothRef.current.y + dy * smoothFactor,
        };
        setSmooth({ ...smoothRef.current });
      }
      rafRef.current = requestAnimationFrame(lerp);
    };
    rafRef.current = requestAnimationFrame(lerp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [smoothFactor]);

  return {
    x: raw.x,
    y: raw.y,
    smoothX: smooth.x,
    smoothY: smooth.y,
  };
}
