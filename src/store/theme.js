import { getStorageItem, removeStorageItem, setStorageItem } from "./storageHelpers";

export const themes = ["auto", "light", "dark"];

// true = dark, false = light, nothing saved = the theme of the device
const KEY = "TheFoodItUserIsDarkMode";
const deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)");

export function readTheme() {
  const isDark = getStorageItem(KEY);
  if (typeof isDark !== "boolean") return "auto";
  return isDark ? "dark" : "light";
}

export function applyTheme() {
  const theme = readTheme();
  const isDark = theme === "auto" ? deviceIsDark.matches : theme === "dark";
  document.body.setAttribute("data-theme", isDark ? "dark" : "light");
}

export function saveTheme(theme, dispatch) {
  if (theme === "auto") removeStorageItem(KEY, dispatch);
  else setStorageItem(KEY, theme === "dark", dispatch);
  applyTheme();
}

// Before the first drawing of the page, and then when the device changes theme
export function startTheme() {
  applyTheme();
  deviceIsDark.addEventListener("change", applyTheme);
}
