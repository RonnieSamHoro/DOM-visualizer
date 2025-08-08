"use client";

import { useEffect, useState, useCallback } from "react";

export default function useTheme() {
const [theme, setTheme] = useState("system"); // "light" | "dark" | "system"
const [isDark, setIsDark] = useState(false);

// Apply theme to documentElement
const applyTheme = useCallback((mode) => {
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const shouldDark = mode === "dark" || (mode === "system" && prefersDark);

if (shouldDark) {
  document.documentElement.classList.add("dark");
  setIsDark(true);
} else {
  document.documentElement.classList.remove("dark");
  setIsDark(false);
}

}, []);

// Initialize from localStorage or system
useEffect(() => {
const saved = localStorage.getItem("theme");
const initial = saved === "light" || saved === "dark" ? saved : "system";
setTheme(initial);
applyTheme(initial);

const media = window.matchMedia("(prefers-color-scheme: dark)");
const handleChange = () => {
  if (initial === "system") applyTheme("system");
};
media.addEventListener("change", handleChange);
return () => media.removeEventListener("change", handleChange);
}, [applyTheme]);

const setLight = () => {
localStorage.setItem("theme", "light");
setTheme("light");
applyTheme("light");
};

const setDark = () => {
localStorage.setItem("theme", "dark");
setTheme("dark");
applyTheme("dark");
};

const setSystem = () => {
localStorage.setItem("theme", "system");
setTheme("system");
applyTheme("system");
};

const toggle = () => {
if (theme === "dark") setLight();
else setDark();
};

return {
theme, // "light" | "dark" | "system"
isDark, // boolean
setLight,
setDark,
setSystem,
toggle
};
}