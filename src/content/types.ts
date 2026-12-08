import type { ImageMetadata } from "astro";
import type { IconName } from "@/components/ui/Icon.astro";
import type { FieldId } from "@/lib/form-fields";

/** Llamado a la acción. `action: "quote"` abre el drawer de cotización. */
export interface Cta {
  label: string;
  /** Identificador estable para la medición (cta_click.cta_id). */
  id: string;
  action?: "quote";
  href?: string;
  /** Ícono animado que refuerza la promesa del botón (ver TimerIcon). */
  icon?: "stopwatch" | "hourglass";
}

export interface HeroContent {
  title: string;
  body: string;
  cta: Cta;
  image: ImageMetadata;
  imageAlt: string;
  /** Parte final del título que va en negrita, en su propia línea; el resto va en regular. */
  emphasis?: string;
  /** Parte de `emphasis` que se subraya con un trazo a mano al hover (p. ej. el precio). */
  underline?: string;
  /** Toda la sección abre el CTA al hacer clic (variante B). */
  clickable?: boolean;
  /** Con motion: cómo entra el coral al hover. bar = barrido, fade = fundido. */
  hoverFill?: "bar" | "fade";
  /** La foto ocupa todo el alto del hero, sin aire arriba ni abajo (variante B). */
  fullBleed?: boolean;
}

export interface MediaCardItem {
  title: string;
  body: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface IconCardItem {
  title: string;
  body: string;
  icon: IconName;
}

export interface ContactCardItem {
  eyebrow: string;
  title: string;
  body: string;
  icon: IconName;
  cta: Cta;
  channel: string;
}

export interface LeadFormContent {
  formName: string;
  title: string;
  intro: string;
  fields: FieldId[];
  submitLabel: string;
  /** Admite {nombre} y {celular}, que se llenan con lo que escribió la persona. */
  successTitle: string;
  /** Opcional: reemplaza el título del drawer en la confirmación. */
  successHeading?: string;
  successBody: string;
  /** Llamado después de enviar: en vez de solo cerrar, invita a seguir explorando. */
  successCta: { label: string; href: string };
  /** Nombre corto del paso 1 en el indicador de pasos. */
  stepLabel?: string;
  /** Paso 2: datos que faltan para cotizar. Se muestra tras guardar el lead del paso 1. */
  followUp?: {
    confirmation: string;
    title: string;
    fields: FieldId[];
    submitLabel: string;
    editLabel: string;
    /** Nombre corto del paso 2 en el indicador de pasos. */
    stepLabel?: string;
  };
}

/** Secciones de cuerpo que se pueden reordenar por variante. */
export type BodySection = "assistances" | "promo" | "benefits" | "channels" | "faq";

export interface LandingContent {
  variant: "A" | "B";
  /** Activa entradas al scroll, hover elevado y parallax en los componentes. */
  motion?: boolean;
  /** image: ruta en /public de la imagen para redes (1200 × 630). */
  seo: { title: string; description: string; image: string; imageAlt: string };
  header: { cta: Cta; breadcrumb: { label: string; href?: string }[] };
  hero: HeroContent;
  order: BodySection[];
  /** Fondo por sección, para mantener la alternancia claro/oscuro al reordenar. */
  surfaces?: Partial<Record<BodySection, "default" | "subtle" | "brand">>;
  assistances: { title: string; subtitle: string; items: MediaCardItem[] };
  promo: { title: string; body: string; cta: Cta; image: ImageMetadata; imageAlt: string };
  benefits: { title: string; items: IconCardItem[] };
  channels: {
    title: string;
    cta: Cta;
    image: ImageMetadata;
    imageAlt: string;
    items: ContactCardItem[];
    /** Toda la card de contacto es clicable (variante B). */
    clickableCards?: boolean;
  };
  faq: { title: string; body: string; items: { question: string; answer: string }[] };
  form: LeadFormContent;
  footer: { legal: string };
}
