# Tipografía Bolívar

Los archivos de la fuente son propiedad de Seguros Bolívar y no se publican en este repositorio.

La landing la carga igual que segurosbolivar.com: woff2 alojados en el propio sitio, con `preload` y `font-display: swap`. Sin los archivos, la página usa la fuente del sistema (`ui-sans-serif, system-ui`) y no se rompe.

Para usarla, copia aquí:

- `bolivar-regular.woff2` (400)
- `bolivar-bold.woff2` (700)
- `bolivar-extrabold.woff2` (800)

En el despliegue (Coolify), los archivos llegan por variables de entorno privadas de build: `FONT_BOLIVAR_400_B64`, `FONT_BOLIVAR_700_B64` y `FONT_BOLIVAR_800_B64`, con cada woff2 en base64. `scripts/fonts.mjs` los escribe aquí antes de compilar.
