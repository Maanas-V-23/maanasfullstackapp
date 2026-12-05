import { FaMoon, FaSun } from "react-icons/fa";
import "./ThemeToggle.css";

// Provides a clearly labeled button for switching between light and dark mode.
export default function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const ThemeIcon = theme === "dark" ? FaSun : FaMoon;

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === "dark"}
      onClick={onToggle}
    >
      <ThemeIcon aria-hidden="true" focusable="false" />
      <span>{nextTheme === "dark" ? "Dark mode" : "Light mode"}</span>
    </button>
  );
}
