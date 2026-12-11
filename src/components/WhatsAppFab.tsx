"use client";

import { useEffect, useState } from "react";
import { site, whatsappUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

const HINT_STORAGE_KEY = "ajoloteweb-whatsapp-fab-hint";

/**
 * Botón flotante de WhatsApp. Aparece al pasar el hero, se oculta sobre el CTA
 * final y en móvil muestra un globo de ayuda una sola vez por sesión.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const cta = document.getElementById("contacto");

    let heroVisible = Boolean(hero);
    let ctaVisible = false;

    const update = () => setVisible(!heroVisible && !ctaVisible);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) heroVisible = entry.isIntersecting;
          if (entry.target === cta) ctaVisible = entry.isIntersecting;
        }
        update();
      },
      { threshold: 0 },
    );

    if (hero) observer.observe(hero);
    if (cta) observer.observe(cta);

    if (!hero && !cta) {
      const fallback = window.setTimeout(() => setVisible(true), 0);
      return () => {
        observer.disconnect();
        window.clearTimeout(fallback);
      };
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;

    try {
      if (sessionStorage.getItem(HINT_STORAGE_KEY)) return;
    } catch {
      // Si sessionStorage falla, el globo se muestra una vez en esta carga.
    }

    const show = window.setTimeout(() => {
      setHint(true);
      try {
        sessionStorage.setItem(HINT_STORAGE_KEY, "1");
      } catch {
        // Sin sessionStorage, se muestra solo en esta carga.
      }
    }, 5000);
    const hide = window.setTimeout(() => setHint(false), 11000);

    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  const bubbleVisibility = hint
    ? "opacity-100"
    : "opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100";

  return (
    <div
      className={`fixed right-4 z-40 transition duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ bottom: "calc(16px + env(safe-area-inset-bottom))" }}
    >
      <span
        aria-hidden="true"
        className="whatsapp-fab-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25D366] motion-reduce:hidden"
      />

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className="group relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-10px_rgba(37,211,102,0.65)] transition duration-300 hover:scale-105 hover:bg-[#1EBE5A] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1EBE5A] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-full top-1/2 mr-3 w-max max-w-[15rem] -translate-y-1/2 rounded-xl border border-line bg-surface px-3.5 py-2 text-left text-sm font-medium leading-snug text-ink shadow-[var(--shadow-card)] transition duration-300 ${bubbleVisibility}`}
        >
          {site.whatsappFab.label}
          <span
            aria-hidden="true"
            className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-r border-line bg-surface"
          />
        </span>

        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
