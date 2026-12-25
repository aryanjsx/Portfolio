import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
} from "react";

const THEMES = ["light", "dark"];

const ThemeContext = createContext(undefined);

let currentThemeName = "dark";
const listeners = new Set();

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return currentThemeName;
}

function getServerSnapshot() {
  return "dark";
}

function applyThemeAttribute(name) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", name);
    document.documentElement.style.colorScheme = name;
  }
}

function setThemeStore(name) {
  if (name === currentThemeName) return;
  currentThemeName = name;
  applyThemeAttribute(name);
  emitChange();
}

if (typeof window !== "undefined") {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr && THEMES.includes(attr)) {
    currentThemeName = attr;
  } else {
    try {
      const stored = localStorage.getItem("theme");
      if (stored && THEMES.includes(stored)) currentThemeName = stored;
    } catch { /* storage unavailable */ }
  }
}

export function ThemeProvider({ children }) {
  const themeName = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = useCallback(() => {
    const next = currentThemeName === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
    setThemeStore(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
