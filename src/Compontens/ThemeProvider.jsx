import React, { useEffect, useState } from "react";
import ThemeContext from "./ThemeContext";

const THEME_KEY = "site:theme";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) {
      console.log("Found stored theme:", stored);
      return stored;
    }
    // fall back to system preference
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      console.log("Using system dark theme preference");
      return "dark";
    }
    console.log("Defaulting to light theme");
    return "light";
  });

  useEffect(() => {
    console.log("Setting theme to:", theme);
    // Add theme transition class to enable smooth transitions
    document.documentElement.classList.add('theme-transition');
    document.documentElement.setAttribute("data-theme", theme);
    console.log("HTML element data-theme attribute:", document.documentElement.getAttribute("data-theme"));
    try { 
      localStorage.setItem(THEME_KEY, theme);
      console.log("Theme saved to localStorage:", theme);
    } catch (e) { 
      console.error("Error saving theme to localStorage:", e);
    }
    
    // Remove transition class after transition completes to prevent unwanted transitions
    const transitionTimeout = setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 400);
    
    return () => clearTimeout(transitionTimeout);
  }, [theme]);

  const toggle = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    console.log("Toggling theme from", theme, "to", newTheme);
    setTheme(newTheme);
  };

  console.log("ThemeProvider rendering with theme:", theme);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}