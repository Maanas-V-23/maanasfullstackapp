import { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "portfolio-theme";

// Reads a saved theme or falls back to the browser's color preference.
export function readInitialTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

// Manages the active theme and persists explicit choices in local storage.
export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme);

  // Applies the active theme to the document so all CSS surfaces update.
  function syncDocumentTheme() {
    document.documentElement.dataset.theme = theme;
  }

  // Switches themes and saves the user's selected preference.
  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  }

  useEffect(syncDocumentTheme, [theme]);

  return { theme, toggleTheme };
}
