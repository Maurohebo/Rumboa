/**
 * Capa de medición. No implementa tags: deja cada evento en window.dataLayer
 * con un esquema estable, listo para que GTM (o el tag que defina el equipo)
 * lo envíe a GA4 / Salesforce. Todos los eventos llevan la variante (A/B) y
 * las UTM de la visita para poder comparar el experimento.
 *
 * Eventos:
 *   cta_click        { cta_id, cta_text, section }
 *   form_open        { trigger }
 *   form_start       { first_field }
 *   form_error       { field }
 *   form_submit      { fields_count }
 *   lead_success     { }           ← conversión principal
 *   faq_open         { question_index, question }
 *   carousel_nav     { direction }
 *   channel_click    { channel }
 */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORAGE_KEY = "rumboa_utm";

/** Guarda las UTM de la URL de llegada para que sigan en la sesión. */
export function captureUtms(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = Object.fromEntries(UTM_KEYS.flatMap((k) => (params.get(k) ? [[k, params.get(k)!]] : [])));
  if (Object.keys(fromUrl).length) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
    return fromUrl;
  }
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function getVariant(): string {
  return document.documentElement.dataset.variant ?? "A";
}

export function track(event: string, params: Params = {}): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    variant: getVariant(),
    page_path: window.location.pathname,
    ...captureUtms(),
    ...params,
  });
  if (import.meta.env.DEV) console.log("%c[dataLayer]", "color:#ff8c70;font-weight:bold", event, params);
}
