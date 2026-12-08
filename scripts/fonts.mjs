/**
 * Escribe la tipografía Bolívar en public/fonts antes del build, a partir de
 * variables de entorno privadas (base64), porque los archivos son de la
 * marca y no se publican en el repositorio.
 *
 *   FONT_BOLIVAR_400_B64 → public/fonts/bolivar-regular.woff2
 *   FONT_BOLIVAR_700_B64 → public/fonts/bolivar-bold.woff2
 *   FONT_BOLIVAR_800_B64 → public/fonts/bolivar-extrabold.woff2
 *
 * Si una variable no existe y el archivo tampoco, no pasa nada: la página
 * usa la fuente del sistema.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const fonts = {
  FONT_BOLIVAR_400_B64: "bolivar-regular.woff2",
  FONT_BOLIVAR_700_B64: "bolivar-bold.woff2",
  FONT_BOLIVAR_800_B64: "bolivar-extrabold.woff2",
};

mkdirSync("public/fonts", { recursive: true });
for (const [env, file] of Object.entries(fonts)) {
  const target = `public/fonts/${file}`;
  const value = process.env[env];
  if (value) {
    writeFileSync(target, Buffer.from(value, "base64"));
    console.log(`[fonts] ${file} escrito desde ${env}`);
  } else if (!existsSync(target)) {
    console.log(`[fonts] ${file} no disponible: se usará la fuente del sistema`);
  }
}
