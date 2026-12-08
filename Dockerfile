# ---- Build ----
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# Variables de build (en Coolify, marcadas como build-time):
#   SITE_URL: URL pública, para canonical, Open Graph y sitemap.
#   FONT_BOLIVAR_*_B64: tipografía Bolívar en base64 (privada, no va en el repo).
ARG SITE_URL
ARG FONT_BOLIVAR_400_B64
ARG FONT_BOLIVAR_700_B64
ARG FONT_BOLIVAR_800_B64
ENV SITE_URL=$SITE_URL
RUN FONT_BOLIVAR_400_B64="$FONT_BOLIVAR_400_B64" \
    FONT_BOLIVAR_700_B64="$FONT_BOLIVAR_700_B64" \
    FONT_BOLIVAR_800_B64="$FONT_BOLIVAR_800_B64" \
    pnpm build

# ---- Servidor estático ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
