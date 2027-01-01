# Build only with locked dependencies. The final container has no Node runtime.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG PUBLIC_SITE_MODE=preview
ENV PUBLIC_SITE_MODE=${PUBLIC_SITE_MODE}
ENV ASTRO_TELEMETRY_DISABLED=1
RUN node scripts/check-deploy.mjs && npm run build

FROM nginx:stable-alpine
RUN rm -rf /usr/share/nginx/html/*
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80
