# syntax=docker/dockerfile:1
FROM node:22-alpine

WORKDIR /iptv

ENV TZ=Asia/Shanghai \
    PUPPETEER_SKIP_DOWNLOAD=true \
    mdataDir=/iptv/data

RUN apk add --no-cache tini tzdata ca-certificates curl \
  && ln -snf /usr/share/zoneinfo/$TZ /etc/localtime \
  && echo $TZ > /etc/timezone

COPY logo-pack ./logo-pack
COPY package*.json ./

RUN if [ -f package-lock.json ]; then \
      npm ci --omit=dev; \
    else \
      npm install --omit=dev; \
    fi

COPY --exclude=logo-pack . .

VOLUME ["/iptv/data", "/migu/data"]

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "app.js"]
