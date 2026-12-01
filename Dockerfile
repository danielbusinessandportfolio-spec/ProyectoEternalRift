# =============================
# FRONTEND BUILD
# =============================

FROM node:24.15.0-bookworm-slim AS frontend

WORKDIR /app

RUN npm install -g npm@11.12.1

COPY Frontend/package*.json ./

RUN npm ci

COPY Frontend/ ./

RUN npm run build

# =============================
# PHP PRODUCTION SERVER
# =============================

FROM php:8.3-apache

WORKDIR /var/www/html

COPY --from=frontend /app/dist/ /var/www/html/

# =============================
# APACHE MODULES
# =============================

RUN a2enmod headers rewrite mime

# =============================
# RENDER PORT
# =============================

RUN sed -i 's/Listen 80/Listen 10000/' \
    /etc/apache2/ports.conf

RUN sed -i 's/<VirtualHost \*:80>/<VirtualHost *:10000>/' \
    /etc/apache2/sites-available/000-default.conf

# =============================
# WEBGPU AND WEBASSEMBLY
# =============================

RUN printf 'AddType application/wasm .wasm\n\
Header always set Cross-Origin-Opener-Policy "same-origin"\n\
Header always set Cross-Origin-Embedder-Policy "require-corp"\n' \
    > /etc/apache2/conf-available/webgpu.conf

RUN a2enconf webgpu

EXPOSE 10000

CMD ["apache2-foreground"]
