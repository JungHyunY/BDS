import React, { createContext, useContext, useState, useEffect } from 'react';
import { applyTheme, getActiveTheme } from '../../tokens/bdsThemeEngine';

const BdsThemeContext = createContext({
  theme: 'sapphireOps',
  setTheme: () => {},
  toggleTheme: () => {},
  primaryColor: '#0066FF',
  setPrimaryColor: () => {},
  borderRadius: '10px',
  setBorderRadius: () => {}
});

/**
 * BdsThemeProvider (Enterprise Global Theme & Astryx Cascade Provider)
 */
export function BdsThemeProvider({
  children,
  defaultTheme = 'sapphireOps',
  defaultPrimaryColor = '#0066FF',
  defaultBorderRadius = '10px'
}) {
  const [theme, setTheme] = useState(defaultTheme);
  const [primaryColor, setPrimaryColor] = useState(defaultPrimaryColor);
  const [borderRadius, setBorderRadius] = useState(defaultBorderRadius);

  useEffect(() => {
    // Apply theme via zero-rerender CSS custom properties
    applyTheme(theme);
    if (primaryColor) {
      document.documentElement.style.setProperty('--bds-primary', primaryColor);
    }
    if (borderRadius) {
      document.documentElement.style.setProperty('--bds-radius', borderRadius);
    }
  }, [theme, primaryColor, borderRadius]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'sapphireOps' ? 'sentinelCyber' : 'sapphireOps'));
  };

  return (
    <BdsThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        primaryColor,
        setPrimaryColor,
        borderRadius,
        setBorderRadius
      }}
    >
      <div className="bds-theme-root">
        {children}
      </div>
    </BdsThemeContext.Provider>
  );
}

export const useBdsTheme = () => useContext(BdsThemeContext);
export default BdsThemeProvider;
