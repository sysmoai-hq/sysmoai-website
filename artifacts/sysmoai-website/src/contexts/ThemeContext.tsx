import React, { useEffect } from 'react';

/**
 * The 2026-12 design has one theme: light pages with dark hero and closing
 * bands. The hook stays so older pages (blog, legal) keep rendering.
 */
const value = { theme: 'light' as const, toggle: () => {}, isDark: false };

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }, []);
  return <>{children}</>;
}

export const useTheme = () => value;
