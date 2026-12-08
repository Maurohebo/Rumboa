/**
 * Versión B (reto): parte de A y cambia solo lo que pide brief_variante_B.md.
 * Hipótesis: precio + tiempo en el primer pantallazo y beneficios antes que
 * servicios adicionales aumentan los clics en cotizar.
 */
import type { LandingContent } from "./types";
import { landingA } from "./landing-a";

export const landingB: LandingContent = {
  ...landingA,
  variant: "B",
  seo: {
    title: "Seguro de auto desde $49.900 al mes | Rumboa Seguros",
    description: "Tu auto protegido desde $49.900 al mes. Cotiza en 2 minutos y elige el plan que se ajusta a tu camino.",
    image: "/og/og-b.jpg",
    imageAlt: "Rumboa Seguros: Tu auto protegido desde $49.900 al mes. Familia junto a su camioneta.",
  },
  motion: true,
  hero: {
    ...landingA.hero,
    title: "Tu auto protegido desde $49.900 al mes",
    body: "Cotiza en 2 minutos y elige el plan que se ajusta a tu camino.",
    cta: { ...landingA.hero.cta, label: "Cotiza en 2 minutos", icon: "hourglass" },
    emphasis: "desde $49.900 al mes",
    underline: "$49.900",
    clickable: true,
    hoverFill: "bar",
    fullBleed: true,
  },
  order: ["benefits", "assistances", "promo", "channels", "faq"],
  // Fondos de B: asistencias y canales en azul claro, para separar secciones
  // sin oscurecer la página; el banner queda oscuro entre los dos.
  surfaces: { assistances: "subtle", channels: "subtle" },
  // Formulario en 2 pasos: nombre y celular para dejar el lead (paso 1) y
  // placa y correo para cotizar (paso 2), con resumen editable del paso 1.
  form: {
    ...landingA.form,
    formName: "cotizacion-auto-2-pasos",
    intro: "Empecemos con tu nombre y tu celular.",
    fields: ["nombre", "celular"],
    stepLabel: "Empecemos con tu nombre y celular",
    submitLabel: "Continuar",
    successTitle: "¡Gracias, {nombre}!",
    successHeading: "Ya estamos calculando tu plan",
    successBody:
      "Con la placa de tu auto preparamos opciones a tu medida. Un asesor te llamará al {celular} en menos de 24 horas hábiles para contarte los precios.",
    followUp: {
      confirmation: "Ya tenemos tus datos:",
      editLabel: "Editar",
      stepLabel: "Ahora, los datos de tu auto",
      title: "Ahora, los datos de tu auto",
      fields: ["placa", "correo"],
      submitLabel: "Ver mi cotización",
    },
  },
  channels: { ...landingA.channels, clickableCards: true },
  promo: {
    ...landingA.promo,
    cta: { ...landingA.promo.cta, label: "Ver planes y precios" },
  },
};
