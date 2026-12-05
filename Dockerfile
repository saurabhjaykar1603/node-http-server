FROM node:24-alpine

LABEL org.opencontainers.image.source="https://github.com/saurabhjaykar1603/node-http-server"

ENV NODE_ENV=production
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY server.js ./

USER node
EXPOSE 5000
CMD ["npm", "start"]
