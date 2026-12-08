/**
 * Catálogo de campos del formulario de cotización. Cada variante de la
 * landing elige cuáles muestra (ver src/content); el componente LeadForm
 * solo pinta la lista que recibe, así que cambiar los campos de A o B es
 * cambiar un arreglo, no copiar un formulario.
 */
export interface FieldDefinition {
  id: string;
  label: string;
  type: "text" | "tel" | "email";
  placeholder: string;
  autocomplete?: string;
  inputmode?: "text" | "numeric" | "tel" | "email";
  pattern?: string;
  maxlength?: number;
  /** Mensaje si el campo queda vacío o no cumple el formato. */
  error: string;
  hint?: string;
  transform?: "uppercase";
}

export const FIELDS = {
  nombre: {
    id: "nombre",
    label: "Nombre completo",
    type: "text",
    placeholder: "Ej.: Ana María Gómez",
    autocomplete: "name",
    pattern: "\\S+\\s+\\S+.*",
    error: "Escribe tu nombre y apellido.",
  },
  celular: {
    id: "celular",
    label: "Celular",
    type: "tel",
    placeholder: "Ej.: 3105559999",
    autocomplete: "tel-national",
    inputmode: "numeric",
    pattern: "3\\d{9}",
    maxlength: 10,
    error: "Escribe un celular de 10 dígitos que empiece por 3.",
  },
  correo: {
    id: "correo",
    label: "Correo electrónico",
    type: "email",
    placeholder: "Ej.: ana@correo.com",
    autocomplete: "email",
    inputmode: "email",
    error: "Escribe un correo válido, por ejemplo ana@correo.com.",
  },
  placa: {
    id: "placa",
    label: "Placa del auto",
    type: "text",
    placeholder: "Ej.: ABC123",
    autocomplete: "off",
    pattern: "[A-Za-z]{3}\\d{3}",
    maxlength: 6,
    error: "La placa tiene 3 letras y 3 números, por ejemplo ABC123.",
    hint: "Con la placa traemos los datos de tu auto.",
    transform: "uppercase",
  },
} as const satisfies Record<string, FieldDefinition>;

export type FieldId = keyof typeof FIELDS;
