"use client";

import { createContext, useState, useContext, useEffect } from "react";

const ThemeContext = createContext();

function resolveTheme() {
  const saved = localStorage.getItem("vp_theme");
  if (saved === "light" || saved === "dark") return saved;

  // Follow the user's OS setting
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  if (prefersLight) return "light";

  // Region fallback: UK defaults to light, NG to dark
  return window.location.pathname.startsWith("/uk") ? "light" : "dark";
}

function applyTheme(t) {
  if (t === "light") {
    document.documentElement.classList.add("light");
  } else {
    document.documentElement.classList.remove("light");
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const t = resolveTheme();
    applyTheme(t);
    const id = requestAnimationFrame(() => setTheme(t));

    // Follow OS changes while the user hasn't picked a theme manually
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e) => {
      if (localStorage.getItem("vp_theme")) return;
      const next = e.matches ? "light" : "dark";
      setTheme(next);
      applyTheme(next);
    };
    mq.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    localStorage.setItem("vp_theme", next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
