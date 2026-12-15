import { createContext } from "preact";
import {
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "preact/hooks";
import { isValidTheme, THEMES, type Theme } from "../config/themes";

const THEME_KEY = "vite-ui-theme";

type ThemeProviderState = {
  theme: Theme;
  setTheme: (next: Theme) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(
  undefined,
);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = THEME_KEY,
}: {
  children: preact.ComponentChildren;
  defaultTheme?: Theme | "system";
  storageKey?: string;
}) {
  // Hydrate with the same theme used for the static markup.
  const [preference, setThemeState] = useState<Theme | null>(null);
  const theme =
    preference ?? (defaultTheme === "system" ? THEMES.light : defaultTheme);

  useLayoutEffect(() => {
    let initial = defaultTheme;
    try {
      const saved = localStorage.getItem(storageKey);
      if (isValidTheme(saved)) initial = saved;
    } catch {}
    setThemeState(
      initial === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? THEMES.dark
          : THEMES.light
        : initial,
    );
  }, [defaultTheme, storageKey]);

  useEffect(() => {
    if (!preference) return;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(storageKey, theme);
    } catch {}
  }, [preference, theme, storageKey]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKey && e.newValue && isValidTheme(e.newValue))
        setThemeState(e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [storageKey]);

  const setTheme = (next: Theme) => setThemeState(next);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeProviderContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
