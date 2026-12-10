FROM node:22-alpine

WORKDIR /app

COPY Server/package*.json ./
RUN npm install --omit=dev

COPY Server/src ./src

EXPOSE 4173

CMD ["node", "src/index.js"]
