import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const predefinedThemes = {
  emerald: {
    name: 'Emerald Professional',
    colors: {
      primary: '160 81% 40%',
      secondary: '160 31% 25%',
      accent: '158 65% 48%',
      background: '0 0% 100%',
      foreground: '160 10% 15%',
      muted: '160 15% 95%',
      border: '160 20% 85%'
    }
  },
  ocean: {
    name: 'Ocean Depth',
    colors: {
      primary: '199 95% 35%',
      secondary: '200 25% 25%',
      accent: '197 71% 52%',
      background: '0 0% 100%',
      foreground: '200 10% 15%',
      muted: '200 15% 95%',
      border: '200 20% 85%'
    }
  },
  sunset: {
    name: 'Sunset Warmth',
    colors: {
      primary: '25 95% 53%',
      secondary: '20 25% 25%',
      accent: '30 90% 58%',
      background: '0 0% 100%',
      foreground: '25 10% 15%',
      muted: '25 15% 95%',
      border: '25 20% 85%'
    }
  },
  midnight: {
    name: 'Midnight Dark',
    colors: {
      primary: '210 40% 65%',
      secondary: '210 40% 25%',
      accent: '210 50% 70%',
      background: '222 14% 8%',
      foreground: '210 40% 90%',
      muted: '217 19% 15%',
      border: '217 19% 20%'
    }
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('emerald');
  const [customColors, setCustomColors] = useState({});

  useEffect(() => {
    const theme = predefinedThemes[currentTheme];
    const colors = { ...theme.colors, ...customColors };
    
    const root = document.documentElement;
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });
  }, [currentTheme, customColors]);

  const updateCustomColor = (colorName, hslValue) => {
    setCustomColors(prev => ({
      ...prev,
      [colorName]: hslValue
    }));
  };

  const resetToTheme = (themeName) => {
    setCurrentTheme(themeName);
    setCustomColors({});
  };

  return (
    <ThemeContext.Provider value={{
      currentTheme,
      predefinedThemes,
      customColors,
      updateCustomColor,
      resetToTheme
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};