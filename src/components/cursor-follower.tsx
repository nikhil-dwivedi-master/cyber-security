"use client";

import { useState, useEffect } from 'react';

export function CursorFollower() {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full z-[9999] blur-2xl"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle, hsla(140, 70%, 40%, 0.6) 0%, transparent 70%)',
        transition: 'transform 0.1s ease-out',
      }}
    />
  );
}
