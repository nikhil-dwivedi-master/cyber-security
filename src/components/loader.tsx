"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Loader() {
  const [counter, setCounter] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      const interval = setInterval(() => {
        setCounter((prev) => {
          if (prev < 100) {
            return prev + 1;
          }
          clearInterval(interval);
          return 100;
        });
      }, 25); 

      return () => clearInterval(interval);
    }
  }, [isMounted]);

  useEffect(() => {
    const handleLoad = () => {
        if (counter === 100) {
            setTimeout(() => setIsLoaded(true), 500);
        }
    };
    
    if (document.readyState === 'complete') {
        handleLoad();
    } else {
        window.addEventListener('load', handleLoad);
        if (counter === 100) {
            handleLoad();
        }
    }
    
    return () => window.removeEventListener('load', handleLoad);

  }, [counter]);

  if (!isMounted) {
    return null;
  }
  
  return (
    <div
      className={cn(
        "fixed inset-0 z-[99999] flex items-center justify-center bg-background transition-opacity duration-1000",
        isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div className="flex items-end">
        <p className="font-headline text-6xl md:text-8xl font-bold text-primary tracking-tighter">
          {counter}
        </p>
        <p className="font-headline text-3xl md:text-5xl font-bold text-primary">%</p>
      </div>
    </div>
  );
}
