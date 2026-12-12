import { site } from "@/config/site";

const siteUrl = site.siteUrl.replace(/\/$/, "");
const businessId = `${siteUrl}/#business`;
const websiteId = `${siteUrl}/#website`;
const serviceId = `${siteUrl}/#paquete-ajoloteweb`;
const faqId = `${siteUrl}/#preguntas-frecuentes`;

const telephone = `+${site.whatsappNumber.replace(/[^\d]/g, "")}`;

const address = {
  "@type": "PostalAddress",
  addressLocality: "Tepic",
  addressRegion: "Nayarit",
  addressCountry: "MX",
};

const areaServed = [
  { "@type": "City", name: "Tepic" },
  { "@type": "AdministrativeArea", name: "Nayarit" },
];

const logoUrl = `${siteUrl}/image/ajoloteweb-logo.svg`;

const business = {
  "@type": "ProfessionalService",
  "@id": businessId,
  name: site.name,
  url: `${siteUrl}`,
  description: site.description,
  telephone,
  address,
  areaServed,
  image: logoUrl,
  logo: { "@type": "ImageObject", url: logoUrl },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "WhatsApp",
      telephone,
      availableLanguage: "es-MX",
    },
  ],
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: `${siteUrl}`,
  inLanguage: "es-MX",
  publisher: { "@id": businessId },
};

const service = {
  "@type": "Service",
  "@id": serviceId,
  name: "Paquete Ajoloteweb",
  description: `Paquete para que te encuentren en Google y te escriban por WhatsApp: perfil, reseñas, WhatsApp y página web. Mensualidad con hosting, dominio, hasta ${site.pricing.monthlyAdjustments} ajustes pequeños, reporte mensual y soporte.`,
  provider: { "@id": businessId },
  areaServed,
  serviceType: "Perfil de Google, reseñas, WhatsApp y página web para negocios locales",
  offers: [
    {
      "@type": "Offer",
      name: "Pago inicial",
      price: site.prices.setup,
      priceCurrency: "MXN",
      description: "Pago único para dejar listo tu perfil, reseñas, WhatsApp y página web.",
    },
    {
      "@type": "Offer",
      name: "Mensualidad",
      price: site.prices.monthly,
      priceCurrency: "MXN",
      description: "Mensualidad con hosting, dominio, ajustes pequeños, reporte mensual y soporte por WhatsApp.",
    },
  ],
};

const faqPage = {
  "@type": "FAQPage",
  "@id": faqId,
  mainEntity: site.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [business, website, service, faqPage],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
