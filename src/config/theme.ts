export type Theme = "light" | "dark";

export const themeStorageKey = "ajoloteweb-theme";

export const themeColors: Record<Theme, string> = {
  light: "#f6f2fc",
  dark: "#2e1f5e",
};
