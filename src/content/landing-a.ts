/**
 * Versión A (control): textos del Figma y de textos_landing.md.
 */
import type { LandingContent } from "./types";
import hero from "@/assets/img/hero.webp";
import regreso from "@/assets/img/asistencia-regreso.webp";
import familia from "@/assets/img/asistencia-familia.webp";
import envios from "@/assets/img/asistencia-envios.webp";
import recibe from "@/assets/img/asistencia-recibe.webp";
import bannerRuta from "@/assets/img/banner-ruta.webp";
import bannerApp from "@/assets/img/banner-app.webp";

const quote = (id: string, label = "Cotizar mi seguro") => ({ id, label, action: "quote" as const });

export const landingA: LandingContent = {
  variant: "A",
  seo: {
    title: "Seguro de auto | Rumboa Seguros",
    description:
      "Protección para tu auto y asistencia cuando un imprevisto cambie tus planes. Cotiza tu seguro de auto Rumboa.",
    image: "/og/og-a.jpg",
    imageAlt: "Rumboa Seguros: Tu auto, en buenas manos. Familia junto a su camioneta.",
  },
  header: {
    cta: quote("header"),
    breadcrumb: [{ label: "Inicio", href: "#" }, { label: "Personas", href: "#" }, { label: "Seguro de auto" }],
  },
  hero: {
    title: "Tu auto, en buenas manos",
    body: "Con Rumboa Seguros, sigue disfrutando del camino. Encuentra protección para tu auto y apoyo cuando un imprevisto cambie tus planes.",
    cta: quote("hero"),
    image: hero,
    imageAlt: "Familia sacando el equipaje del baúl de su camioneta al llegar a casa",
  },
  order: ["assistances", "promo", "benefits", "channels", "faq"],
  assistances: {
    title: "Una ayuda extra para tu día a día",
    subtitle: "Servicios incluidos en nuestro plan Rumboa Plus.",
    items: [
      {
        title: "Tu regreso seguro",
        body: "Si hoy prefieres no conducir, un conductor te lleva a casa en tu propio auto.",
        image: regreso,
        imageAlt: "Conductor manejando el auto de una pareja que viaja en el asiento trasero",
      },
      {
        title: "Viaja en familia",
        body: "Cuenta con un conductor para acompañarte a ti y a tu familia en sus recorridos.",
        image: familia,
        imageAlt: "Mujer conduciendo con su madre y sus hijos dentro del auto",
      },
      {
        title: "Envíos sin vueltas",
        body: "Envía documentos y paquetes pequeños dentro de tu ciudad sin cambiar tus planes.",
        image: envios,
        imageAlt: "Mensajero entregando un paquete a una mujer en la puerta de su casa",
      },
      {
        title: "Recibe sin afanes",
        body: "Deja el estacionamiento de tus invitados en otras manos y disfruta del encuentro.",
        image: recibe,
        imageAlt: "Anfitrión recibiendo a sus invitados mientras un conductor estaciona el auto",
      },
    ],
  },
  promo: {
    title: "Tu próxima ruta, con respaldo",
    body: "Conoce nuestros planes y elige cómo quieres proteger tu auto en cada recorrido.",
    cta: quote("banner"),
    image: bannerRuta,
    imageAlt: "Pareja sonriendo mientras conduce por una carretera de montaña",
  },
  benefits: {
    title: "Más tranquilidad en cada kilómetro",
    items: [
      {
        icon: "message-more",
        title: "Contigo en cada paso",
        body: "Recibe orientación y acompañamiento para resolver los imprevistos del camino.",
      },
      {
        icon: "headset",
        title: "Ayuda las 24 horas",
        body: "Solicita grúa, cerrajería o apoyo en la vía según las condiciones de tu plan.",
      },
      {
        icon: "smartphone",
        title: "Todo desde tu celular",
        body: "Consulta tu seguro, solicita asistencia y sigue tus gestiones desde la app Rumboa.",
      },
    ],
  },
  channels: {
    title: "Lleva tu seguro contigo. Con la app Rumboa, pedir ayuda es más fácil, estés donde estés.",
    cta: { id: "app", label: "Conocer la app", href: "#app" },
    image: bannerApp,
    imageAlt: "Mujer revisando su celular en una oficina",
    items: [
      {
        channel: "whatsapp",
        icon: "whatsapp",
        eyebrow: "WhatsApp · Demo",
        title: "+00 000 000 0000",
        body: "Resuelve tus dudas por chat. Número ficticio para esta demostración.",
        cta: { id: "channel-whatsapp", label: "Abrir chat", href: "#whatsapp" },
      },
      {
        channel: "portal",
        icon: "hand-heart",
        eyebrow: "Portal Rumboa",
        title: "Tu espacio personal",
        body: "Consulta tu plan y solicita asistencia desde un solo lugar.",
        cta: { id: "channel-portal", label: "Entrar al portal", href: "#portal" },
      },
      {
        channel: "phone",
        icon: "phone",
        eyebrow: "Línea de ayuda · Demo",
        title: "000 000 0000",
        body: "Te acompañamos por teléfono. Línea ficticia, sin servicio real.",
        cta: { id: "channel-phone", label: "Llamar ahora", href: "tel:0000000000" },
      },
    ],
  },
  faq: {
    title: "Tus dudas, sin rodeos",
    body: "Conoce lo esencial antes de elegir tu seguro. Queremos que decidas con tranquilidad.",
    items: [
      {
        question: "¿Qué incluye el seguro de auto Rumboa?",
        answer:
          "Cubre daños a tu auto, responsabilidad civil y, con el plan Rumboa Plus, servicios adicionales como conductor elegido y envíos dentro de tu ciudad.",
      },
      {
        question: "¿Cómo puedo cotizar mi seguro?",
        answer:
          "Haz clic en «Cotizar mi seguro», ingresa la placa de tu auto y en pocos minutos verás los planes disponibles.",
      },
      {
        question: "¿De qué depende el precio de mi plan?",
        answer: "Del modelo y el año de tu auto, la ciudad donde circulas y las coberturas que elijas.",
      },
      {
        question: "¿Qué hago si tengo un accidente?",
        answer:
          "Mantén la calma, ponte a salvo y comunícate con la línea de ayuda o desde la app Rumboa para recibir orientación.",
      },
      {
        question: "¿Cómo solicito un servicio de asistencia?",
        answer: "Desde la app Rumboa, el portal o la línea de ayuda, según las condiciones de tu plan.",
      },
      {
        question: "¿Dónde consulto las condiciones de mi seguro?",
        answer: "En el portal Rumboa, en la sección «Mi plan», encuentras tu póliza y sus condiciones.",
      },
    ],
  },
  form: {
    formName: "cotizacion-auto",
    title: "Cotiza tu seguro de auto",
    intro: "Déjanos tus datos y un asesor te contactará con los planes para tu auto.",
    fields: ["nombre", "celular", "correo", "placa"],
    submitLabel: "Quiero mi cotización",
    successTitle: "¡Gracias, {nombre}!",
    successBody:
      "Un asesor de Rumboa te llamará al {celular} en menos de 24 horas hábiles para armar contigo el plan ideal para tu auto.",
    successCta: { label: "Conoce otros seguros Rumboa", href: "#seguros" },
  },
  footer: { legal: "© 2026 Rumboa · Marca ficticia · Contenido de muestra para una prueba de diseño web" },
};
