"use client";

import useTheme from "../hooks/useTheme";

export default function ThemeToggle({ variant = "button" }) {
  const { theme, isDark, toggle, setLight, setDark, setSystem } = useTheme();

  if (variant === "segmented") {
    return (
      <div className="inline-flex items-center gap-1 rounded-md border border-gray-200 dark:border-gray-700 p-1 bg-white dark:bg-slate-800">
        <button
          onClick={setLight}
          className={`px-3 py-1 rounded ${theme === "light" ? "bg-gray-200 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-700"}`}
        >
          Light
        </button>
        <button
          onClick={setDark}
          className={`px-3 py-1 rounded ${theme === "dark" ? "bg-gray-200 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-700"}`}
        >
          Dark
        </button>
        <button
          onClick={setSystem}
          className={`px-3 py-1 rounded ${theme === "system" ? "bg-gray-200 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-700"}`}
        >
          System
        </button>
      </div>
    );
  }

  // Default: simple toggle
  return (
    <button
      aria-label="Toggle Dark Mode"
      onClick={toggle}
      className="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
      title={isDark ? "Switch to Light" : "Switch to Dark"}
    >
      {isDark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
