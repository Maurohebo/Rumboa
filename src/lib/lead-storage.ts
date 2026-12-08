/**
 * Recuerda nombre y celular en localStorage para no pedirlos de nuevo si la
 * persona vuelve (o recarga) antes de terminar la cotización.
 *
 * Cuidados de privacidad:
 *   - Solo se guarda si la autorización de datos está marcada.
 *   - Solo estos dos campos, nunca correo ni placa.
 *   - Caduca a los 30 días y se borra si la persona desmarca la autorización.
 */
const KEY = "rumboa_lead";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;
export const REMEMBERED_FIELDS = ["nombre", "celular"] as const;

type Stored = { savedAt: number } & Partial<Record<(typeof REMEMBERED_FIELDS)[number], string>>;

export function loadLead(): Partial<Record<string, string>> {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "null") as Stored | null;
    if (!data) return {};
    if (Date.now() - data.savedAt > TTL_MS) {
      localStorage.removeItem(KEY);
      return {};
    }
    const { savedAt: _savedAt, ...values } = data;
    return values;
  } catch {
    return {};
  }
}

export function saveLead(values: Partial<Record<string, string>>): void {
  try {
    const current = loadLead();
    const next: Stored = { ...current, savedAt: Date.now() };
    REMEMBERED_FIELDS.forEach((key) => {
      const value = values[key]?.trim();
      if (value) next[key] = value;
    });
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* Modo privado o almacenamiento lleno: el formulario sigue funcionando. */
  }
}

export function clearLead(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* sin acceso a localStorage */
  }
}
