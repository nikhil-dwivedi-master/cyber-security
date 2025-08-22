"use client";

import React, { createContext, useState, useMemo } from 'react';

export type CursorType = 'default' | 'shield' | 'lock' | 'lightbulb' | 'bot';

type CursorContextType = {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
};

export const CursorContext = createContext<CursorContextType>({
  cursorType: 'default',
  setCursorType: () => {},
});

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorType, setCursorType] = useState<CursorType>('default');

  const value = useMemo(() => ({
    cursorType,
    setCursorType,
  }), [cursorType]);

  return (
    <CursorContext.Provider value={value}>
      {children}
    </CursorContext.Provider>
  );
}
