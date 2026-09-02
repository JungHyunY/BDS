import React, { createContext, useContext, useState, useEffect } from 'react';

const BdsThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  primaryColor: '#2563EB',
  setPrimaryColor: () => {},
  borderRadius: '12px',
  setBorderRadius: () => {}
});

export function BdsThemeProvider({
  children,
  defaultTheme = 'light',
  defaultPrimaryColor = '#2563EB',
  defaultBorderRadius = '12px'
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

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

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
      {children}
    </BdsThemeContext.Provider>
  );
}

export const useBdsTheme = () => useContext(BdsThemeContext);
export default BdsThemeProvider;
