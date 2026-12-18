/**
 * Configuración central de Ajoloteweb.
 * Edita aquí todos los datos del negocio: contacto, precios, demos y enlaces.
 */

export type Demo = {
  title: string;
  niche: string;
  url: string;
  /** `true` si el demo ya está publicado: habilita el botón y el hover. */
  isLive: boolean;
  /** Capturas opcionales. Si hay `desktop`, la tarjeta muestra la imagen. */
  images?: {
    desktop?: string;
    mobile?: string;
  };
  /** Píldoras con lo que incluye el demo. */
  includes: string[];
};

export type HowItWorksIcon = "chat" | "profile" | "chart";

export type HowItWorksStep = {
  number: string;
  title: string;
  description: string;
  tag: string;
  icon: HowItWorksIcon;
};

export type Faq = {
  question: string;
  answer: string;
};

/** Cambios pequeños incluidos cada mes (decisión del dueño). */
const monthlyAdjustments = 2;

/** Texto de tiempo de entrega usado en "Cómo funciona" y preguntas. */
const firstWeekLabel = "la primera semana";

export const site = {
  name: "Ajoloteweb",
  city: "Tepic, Nayarit",

  /** Descripción base para SEO y datos estructurados. */
  description:
    "Perfil de Google, reseñas, WhatsApp y página web para salones, estéticas, barberías y uñas en Tepic, Nayarit. Desde $1,900 + $299 al mes.",

  /** Dominio final del sitio. */
  siteUrl: "https://ajoloteweb.com",

  /** Número de WhatsApp con lada de país, sin signos ni espacios (52 + 10 dígitos). */
  whatsappNumber: "523318502310",
  whatsappMessage:
    "Hola, vi Ajoloteweb y quiero que me encuentren en Google. ¿Me cuentan más?",

  /** ID del contenedor Google Tag Manager (formato GTM-XXXXXXXX). */
  gtmId: "GTM-KBF49W25",

  /** Globo de ayuda del botón flotante de WhatsApp. */
  whatsappFab: {
    label: "¿Te ayudo a que te encuentren?",
  },

  /** Edita precios (MXN). */
  prices: {
    setup: 1900,
    monthly: 299,
  },

  /**
   * Decisiones del dueño sobre el paquete.
   * Edita estos valores con libertad: no hay descuentos ni ofertas falsas.
   */
  pricing: {
    /**
     * Plazo de entrega que se muestra bajo el botón del paquete.
     * Si está vacío, no se muestra nada.
     */
    deliveryTime: "",

    /** Cambios pequeños incluidos cada mes (textos, fotos u horarios). */
    monthlyAdjustments,

    /**
     * Oferta piloto. Si tiene texto, se muestra como franja bajo la tarjeta
     * de precios (y en el hero). Si está vacío, no se muestra nada.
     */
    pilotOffer: "",

    /** Contenido del desplegable "Ver qué incluye exactamente". */
    details: {
      summary: "Ver qué incluye exactamente",
      setupTitle: "Pago inicial",
      setup: [
        "Perfil de Google configurado con categoría, descripción, servicios, horarios y fotos.",
        "Enlace y QR para reseñas listos para imprimir.",
        "Mensajes de WhatsApp guardados como respuestas rápidas.",
        "Página web de una pantalla enlazada a tu perfil.",
      ],
      monthlyTitle: "Mensualidad",
      monthly: [
        "Hosting y dominio.",
        `Hasta ${monthlyAdjustments} cambios pequeños al mes: textos, fotos u horarios.`,
        "Reporte mensual de vistas, llamadas y mensajes del perfil.",
        "Soporte por WhatsApp en horario de atención.",
      ],
      notIncludedTitle: "Qué no incluye",
      notIncluded: [
        "Reseñas compradas o inventadas: las escriben tus clientes reales.",
        "Garantía de posiciones en Google.",
        "Sesiones de fotos.",
        "Publicidad pagada.",
      ],
      needTitle: "Qué necesito de ti",
      need: [
        "Logo, si lo tienes.",
        "Fotos del negocio.",
        "Horarios, servicios y precios.",
        "Acceso para administrar tu perfil de Google.",
      ],
    },
  },

  /** Qué incluye el pago inicial. */
  setupIncludes: [
    "Perfil de Google completo y optimizado",
    "Sistema de reseñas con QR y mensaje de WhatsApp",
    "WhatsApp Business configurado",
    "Página web rápida enlazada a tu perfil",
  ],

  /** Qué incluye la mensualidad. */
  monthlyIncludes: [
    "Hosting y dominio",
    `Hasta ${monthlyAdjustments} ajustes pequeños al mes`,
    "Reporte mensual de vistas, llamadas y mensajes del perfil",
    "Soporte por WhatsApp",
  ],

  /** Texto de tiempo de entrega usado en "Cómo funciona". */
  firstWeekLabel,

  /** Preguntas frecuentes (sección + schema FAQPage). */
  faqs: [
    {
      question: "¿Me garantizas salir en los primeros lugares de Google?",
      answer:
        "No. Lo que hago es dejar tu perfil completo y optimizado para que la gente te encuentre y pueda dejarte reseñas con facilidad. El orden depende de Google y de tu zona.",
    },
    {
      question: "¿Cuánto tarda?",
      answer: `Normalmente ${firstWeekLabel}, una vez que tengo tus datos y fotos. Si falta algo, te digo qué es.`,
    },
    {
      question: "¿Qué necesito para empezar?",
      answer:
        "Nombre del negocio, horarios, fotos y un número de WhatsApp. Si todavía no tienes perfil de Google, te ayudo a crearlo.",
    },
    {
      question: "¿Trabajas solo en Tepic?",
      answer:
        "El servicio está pensado para Tepic y alrededores. También puedo atender negocios de otras ciudades en línea.",
    },
    {
      question: "¿Qué incluye la mensualidad?",
      answer:
        `Hosting y dominio, hasta ${monthlyAdjustments} ajustes pequeños al mes, un reporte de vistas, llamadas y mensajes del perfil, y soporte por WhatsApp.`,
    },
    {
      question: "¿Cómo empiezo?",
      answer:
        "Mándame un WhatsApp con el mensaje que ya viene escrito y vemos tu caso.",
    },
  ] as Faq[],

  /** Pasos de "Cómo funciona". */
  howItWorks: {
    steps: [
      {
        number: "01",
        title: "Cuéntame de tu negocio",
        description:
          "Qué haces, dónde estás y cómo te contactan hoy. Te digo qué necesito para empezar.",
        tag: "Día 1",
        icon: "chat",
      },
      {
        number: "02",
        title: "Configuro todo",
        description:
          "Dejo listo tu perfil de Google, tu sistema de reseñas, tu WhatsApp y tu página.",
        tag: "Primera semana",
        icon: "profile",
      },
      {
        number: "03",
        title: "Lanzamos tu negocio",
        description:
          "Publicamos y cada mes te mando un reporte de vistas, llamadas y mensajes.",
        tag: "Cada mes",
        icon: "chart",
      },
    ] as HowItWorksStep[],
  },

  /** Edita: enlace de Facebook (placeholder). */
  facebookUrl: "https://www.facebook.com/",

  /** Edita: código de verificación de Google Search Console (solo el contenido). */
  googleSiteVerification: "",

  demos: [
    {
      title: "Tu estudio Ideal",
      niche: "Salón de belleza",
      url: "https://tu-estudio-ideal.vercel.app",
      isLive: true,
      images: { desktop: "/image/demo/tu-estudio-ideal.png" },
      includes: ["Galería", "Servicios", "WhatsApp"],
    },
    {
      title: "Salón de uñas",
      niche: "Salón de uñas",
      url: "https://demo-salon-unas.veraramses1234.workers.dev/",
      isLive: true,
      images: { desktop: "/image/demo/salon-unas.png" },
      includes: ["Galería", "Servicios", "WhatsApp"],
    },
    {
      title: "Barbería",
      niche: "Barbería",
      url: "https://salon-barberia.veraramses1234.workers.dev/",
      isLive: true,
      images: { desktop: "/image/demo/salon-barberia.png" },
      includes: ["Galería", "Servicios", "WhatsApp"],
    },
  ] as Demo[],

  otherProject: {
    url: "https://factiram.com/sitios-web",
    label: "Factiram",
  },
};

/** Genera el enlace de WhatsApp con el mensaje prellenado. */
export function whatsappUrl(message: string = site.whatsappMessage): string {
  const number = site.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Formatea un precio en pesos mexicanos, p. ej. 1900 -> "$1,900". */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Muestra el WhatsApp como "331 850 2310" (sin lada de país). */
export function formatWhatsAppDisplay(): string {
  const digits = site.whatsappNumber.replace(/[^\d]/g, "");
  const local = digits.startsWith("52") ? digits.slice(2) : digits;

  if (local.length !== 10) {
    return digits;
  }

  return `${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
}
