import React, { useState, useEffect, createContext } from 'react';

export const ThemeContext = createContext();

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
    const colors = {
      blue: '#3b82f6',
      green: '#10b981',
      violet: '#8b5cf6',
    };
    document.documentElement.style.setProperty('--accent-color', colors[accentColor] || colors.blue);
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem('tableDensity', tableDensity);
  }, [tableDensity]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, accentColor, tableDensity, toggleTheme, setAccentColor, setTableDensity }}>
      {children}
    </ThemeContext.Provider>
  );
};