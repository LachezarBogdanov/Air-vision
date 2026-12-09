FROM node:22-alpine

WORKDIR /usr/src/app

COPY air-vision/package*.json ./
RUN npm install

COPY Server/package*.json ./Server/
RUN cd Server && npm install --omit=dev

COPY . .

RUN chmod +x generate-config.sh

CMD ["sh", "-c", "./generate-config.sh && npm run build && node Server/src/index.js"]