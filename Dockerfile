FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY tailwind.config.js ./
COPY src ./src
COPY index.html ./
COPY pages ./pages
COPY js ./js

RUN npm run build:css



FROM nginx:alpine

COPY index.html /usr/share/nginx/html/
COPY pages /usr/share/nginx/html/pages
COPY js /usr/share/nginx/html/js
COPY images /usr/share/nginx/html/images
COPY robots.txt /usr/share/nginx/html/robots.txt
COPY sitemap.xml /usr/share/nginx/html/sitemap.xml

COPY --from=build /app/dist /usr/share/nginx/html/dist

EXPOSE 80