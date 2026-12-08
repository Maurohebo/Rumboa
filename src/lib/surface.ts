/**
 * Superficie (fondo) de una sección. Es un modo, no un componente nuevo: la
 * misma sección se pinta clara u oscura y sus textos, foco y contrastes se
 * ajustan solos. Sirve para mantener la alternancia claro/oscuro cuando una
 * variante reordena las secciones.
 */
export type Surface = "default" | "subtle" | "brand";

export const surfaceAttrs = (surface: Surface) => ({
  "data-surface": surface,
  class: {
    default: "bg-surface-default text-text-primary",
    subtle: "bg-surface-subtle text-text-primary",
    brand: "bg-surface-brand text-text-inverse",
  }[surface],
});
