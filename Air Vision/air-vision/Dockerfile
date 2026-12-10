FROM node:22-alpine AS build

WORKDIR /app

COPY air-vision/package*.json ./
RUN npm install

COPY air-vision/ ./
RUN chmod +x generate-config.sh
RUN ./generate-config.sh && npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY air-vision/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
