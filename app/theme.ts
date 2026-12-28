const themeKey = "neo5-theme";

export const restoreTheme = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeKey)});
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;

export function toggleTheme() {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const currentTheme = root.dataset.theme ?? systemTheme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;

  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch {
    // The switch still works in this document when storage is unavailable.
  }
}
