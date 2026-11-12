import React, { createContext, useContext, useState, useEffect } from 'react';

const BdsThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  primaryColor: '#0066FF',
  setPrimaryColor: () => {},
  borderRadius: '10px',
  setBorderRadius: () => {}
});

/**
 * BdsThemeProvider (Enterprise Global Theme & Brand Token Provider)
 */
export function BdsThemeProvider({
  children,
  defaultTheme = 'dark',
  defaultPrimaryColor = '#0066FF',
  defaultBorderRadius = '10px'
}) {
  const [theme, setTheme] = useState(defaultTheme);
  const [primaryColor, setPrimaryColor] = useState(defaultPrimaryColor);
  const [borderRadius, setBorderRadius] = useState(defaultBorderRadius);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.setProperty('--bds-primary', primaryColor);
    root.style.setProperty('--bds-radius', borderRadius);
  }, [theme, primaryColor, borderRadius]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <BdsThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        primaryColor,
        setPrimaryColor,
        borderRadius,
        setBorderRadius
      }}
    >
      <div className={theme === 'dark' ? 'dark' : ''}>
        {children}
      </div>
    </BdsThemeContext.Provider>
  );
}

export const useBdsTheme = () => useContext(BdsThemeContext);
export default BdsThemeProvider;
