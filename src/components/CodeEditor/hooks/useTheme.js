import { useState, useEffect } from "react";
import { themeCompartment, customThemeCompartment, getCustomTheme, oneDark, tomorrow,nextTomorrow } from "../config/theme";

export const useTheme = (viewRef,langRef) => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  

  useEffect(() => {
    if (!viewRef.current) return;

    const lang = langRef.current;

    viewRef.current.dispatch({
      effects: [
        // 👇 update syntax theme
        themeCompartment.reconfigure(
          theme === "dark" ? oneDark : nextTomorrow(lang)
        ),

        // 👇 update custom UI theme
        customThemeCompartment.reconfigure(
          getCustomTheme(theme)
        ),
      ],
    });

    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return { theme, toggleTheme };
};