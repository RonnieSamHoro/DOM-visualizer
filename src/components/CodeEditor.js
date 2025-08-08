"use client";

export default function CodeEditor({ value, onChange }) {
  return (
    <textarea
      className="w-full h-full resize-none p-4 font-mono text-sm bg-transparent outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600"
      placeholder="Paste your HTML or CSS code here..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
    />
  );
}
