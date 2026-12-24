import React, { createContext, useCallback, useContext, useLayoutEffect, useState } from 'react';
import { themeManager } from '../utils/themeManager';

// Apply saved theme immediately before first paint
themeManager.init();

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [config, setConfig] = useState(() => ({ ...themeManager.config }));
  const [savedThemes, setSavedThemes] = useState(() => [...themeManager.savedThemes]);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  useLayoutEffect(() => {
    themeManager.applyTheme();
  }, [config]);

  const updateConfig = useCallback((updates, shouldSave = true) => {
    themeManager.updateConfig(updates, shouldSave);
    setConfig({ ...themeManager.config });
  }, []);

  const toggleMode = useCallback(() => {
    themeManager.toggleMode();
    setConfig({ ...themeManager.config });
  }, []);

  const setThemeStyle = useCallback((newStyle) => {
    themeManager.setThemeStyle(newStyle);
    setConfig({ ...themeManager.config });
  }, []);

  const toggleThemeStyle = useCallback(() => {
    themeManager.toggleThemeStyle();
    setConfig({ ...themeManager.config });
  }, []);

  const resetToDefault = useCallback(() => {
    themeManager.resetToDefault();
    setConfig({ ...themeManager.config });
  }, []);

  const saveCustomTheme = useCallback((name) => {
    themeManager.saveCustomTheme(name);
    setSavedThemes([...themeManager.savedThemes]);
  }, []);

  const deleteCustomTheme = useCallback((id) => {
    themeManager.deleteCustomTheme(id);
    setSavedThemes([...themeManager.savedThemes]);
  }, []);

  const applySavedTheme = useCallback((id) => {
    themeManager.applySavedTheme(id);
    setConfig({ ...themeManager.config });
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        config,
        savedThemes,
        isPaper: config.themeStyle === 'paper',
        isDark: config.mode === 'dark',
        isCustomizeOpen,
        openCustomizeTheme: () => setIsCustomizeOpen(true),
        closeCustomizeTheme: () => setIsCustomizeOpen(false),
        toggleCustomizeTheme: () => setIsCustomizeOpen(v => !v),
        updateConfig,
        toggleMode,
        setThemeStyle,
        toggleThemeStyle,
        resetToDefault,
        saveCustomTheme,
        deleteCustomTheme,
        applySavedTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
