import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  const [accentColor, setAccentColor] = useState(() => {
    const savedAccent = localStorage.getItem('accentColor');
    return savedAccent || 'blue';
  });

  const [tableDensity, setTableDensity] = useState(() => {
    const savedDensity = localStorage.getItem('tableDensity');
    return savedDensity || 'comfortable';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('accentColor', accentColor);
    // Apply accent color to CSS variables
    document.documentElement.style.setProperty('--accent-color', getAccentColorValue(accentColor));
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem('tableDensity', tableDensity);
  }, [tableDensity]);

  const getAccentColorValue = (color) => {
    const colors = {
      blue: '#3b82f6',
      green: '#10b981',
      violet: '#8b5cf6',
    };
    return colors[color] || colors.blue;
  };

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      accentColor,
      tableDensity,
      toggleTheme,
      setAccentColor,
      setTableDensity
    }}>
      {children}
    </ThemeContext.Provider>
  );
};  