/**
 * Atributos de motion para el marcado. Con `motion: false` (variante A)
 * devuelven un objeto vacío y el HTML queda idéntico al estático.
 *
 *   <h2 {...reveal(motion)}>          entra subiendo al aparecer en pantalla
 *   <li {...reveal(motion, "up", i)}> igual, escalonado por índice
 *   <h1 {...words(motion)}>           el texto entra palabra por palabra
 *   <img {...parallax(motion, 24)}>   se desplaza ±24 px con el scroll
 *   <a {...hover(motion, "button")}>  reacción al pasar el mouse según el tipo
 */
/** stack: los hijos (con --i) salen en abanico desde detrás del primero. */
export type RevealKind = "up" | "fade" | "scale" | "blur" | "stack";

type Attrs = Record<string, string | undefined>;

export const reveal = (motion: boolean | undefined, kind: RevealKind = "up", index = 0): Attrs =>
  motion ? { "data-reveal": kind, style: index ? `--i:${index}` : undefined } : {};

/** Para títulos cuyas palabras van partidas con <Words>. `label` es el texto completo para lectores de pantalla. */
export const words = (motion: boolean | undefined, label?: string): Attrs =>
  motion ? { "data-words": "", "data-reveal": "up", "aria-label": label } : {};

export const parallax = (motion: boolean | undefined, distance = 24): Attrs =>
  motion ? { "data-parallax": String(distance) } : {};

/** Solo para elementos clicables. button: crece y aparece una flecha · icon: rebota. */
export type HoverKind = "button" | "icon";

export const hover = (motion: boolean | undefined, kind: HoverKind = "button"): Attrs =>
  motion ? { "data-motion-hover": kind } : {};
