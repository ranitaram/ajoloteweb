import { Logo } from "@/components/Logo";
import { formatWhatsAppDisplay, site, whatsappUrl } from "@/config/site";

const sections = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#demos", label: "Demos" },
  { href: "#precios", label: "Precios" },
  { href: "#preguntas", label: "Preguntas" },
];

export function Footer() {
  const hasFacebook = site.facebookUrl !== "https://www.facebook.com/";

  return (
    <footer className="border-t border-line bg-surface/70">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-6 md:pt-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Perfil de Google, WhatsApp y página web para salones, estéticas,
              barberías y uñas en {site.city}.
            </p>
          </div>

          <nav aria-label="Secciones">
            <p className="text-sm font-semibold text-ink">Secciones</p>
            <ul className="mt-3 space-y-2">
              {sections.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded text-sm text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-ink">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  WhatsApp: {formatWhatsAppDisplay()}
                </a>
              </li>
              <li>{site.city}</li>
              {hasFacebook ? (
                <li>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    Facebook
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}. Hecho en {site.city}.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={site.otherProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded underline-offset-2 transition hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Otro proyecto: {site.otherProject.label}
            </a>
            <span>
              Las tarjetas marcadas como ejemplo son diseños de muestra.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
