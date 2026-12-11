"use client";

import { useSyncExternalStore } from "react";
import {
  themeColors,
  themeStorageKey,
  type Theme,
} from "@/config/theme";

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => observer.disconnect();
}

function updateThemeColor(theme: Theme) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => {
      meta.setAttribute("content", themeColors[theme]);
      meta.removeAttribute("media");
    });
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-changing");
  root.setAttribute("data-theme", theme);
  updateThemeColor(theme);

  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Si el navegador bloquea localStorage, el tema sigue funcionando en la sesión.
  }

  window.setTimeout(() => root.classList.remove("theme-changing"), 260);
}

function MoonIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.5A8 8 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function SunIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === "dark";
  const label = isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro";

  return (
    <button
      type="button"
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-[var(--shadow-card)] transition hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      <MoonIcon className="theme-icon-light h-5 w-5" />
      <SunIcon className="theme-icon-dark h-5 w-5" />
    </button>
  );
}

/** Botón flotante que acompaña el scroll, arriba del FAB de WhatsApp. */
export function FloatingThemeToggle() {
  return (
    <div
      className="fixed right-4 z-40"
      style={{ bottom: "calc(84px + env(safe-area-inset-bottom))" }}
    >
      <ThemeToggle />
    </div>
  );
}
