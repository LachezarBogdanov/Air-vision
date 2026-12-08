FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

RUN chmod +x generate-config.sh

CMD ["sh", "-c", "./generate-config.sh && npm run build && npm run preview"]