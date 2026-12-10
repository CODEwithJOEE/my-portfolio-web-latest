import { useState } from "react";
import { Sun, Moon } from "lucide-react";

// Theme is stored on <html data-theme="light|dark"> and in localStorage.
// The initial value is set in index.html before React loads (no flash).
export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the theme still changes for this visit */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#07090d" : "#e6ebf2");
    setTheme(next);
  };

  const toLight = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={toLight ? "Switch to light mode" : "Switch to dark mode"}
      title={toLight ? "Light mode" : "Dark mode"}
      className="neu-btn inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-200"
    >
      {toLight ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
