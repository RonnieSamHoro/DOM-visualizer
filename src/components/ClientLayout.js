"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

export default function ClientLayout({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDarkMode(prefersDark);
      if (prefersDark) document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <div className={clsx(
      "antialiased min-h-screen bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 font-sans flex flex-col"
    )}>
      <header className="flex justify-between items-center px-8 py-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-lg font-semibold tracking-wide">DOM Visualizer</h1>
        <button
          aria-label="Toggle Dark Mode"
          onClick={toggleDarkMode}
          className="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}
