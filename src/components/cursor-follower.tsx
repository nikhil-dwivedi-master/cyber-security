"use client";

import { useState, useEffect, useContext } from 'react';
import { CursorContext } from '@/context/cursor-context';
import { Shield, Lock, Lightbulb, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
    lock: <Lock className="w-full h-full text-primary animate-pulse" />,
    lightbulb: <Lightbulb className="w-full h-full text-primary animate-pulse" />,
    bot: <Bot className="w-full h-full text-primary animate-pulse" />,
    shield: <Shield className="w-full h-full text-primary animate-pulse" />,
};

export function CursorFollower() {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const [isMounted, setIsMounted] = useState(false);
  const { cursorType } = useContext(CursorContext);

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

  const isIcon = cursorType !== 'default';
  const IconComponent = isIcon ? iconMap[cursorType as keyof typeof iconMap] : null;

  return (
    <div
      className={cn(
        "pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 z-[9999] transition-all duration-300 ease-out",
        isIcon ? "w-16 h-16" : "w-6 h-6 rounded-full blur-sm"
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        background: !isIcon ? 'radial-gradient(circle, hsla(140, 80%, 60%, 0.8) 0%, transparent 70%)' : 'transparent',
      }}
    >
        {isIcon && IconComponent}
    </div>
  );
}
