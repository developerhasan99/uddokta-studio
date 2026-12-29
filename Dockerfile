# The marketing site on Railway: Caddy serves the built pages, and deploy/start.sh rebuilds them each Dhaka day.
FROM node:22-bookworm-slim
WORKDIR /app
COPY --from=caddy:2 /usr/bin/caddy /usr/local/bin/caddy
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
ENV ASTRO_TELEMETRY_DISABLED=1
RUN sh deploy/build.sh
CMD ["sh", "deploy/start.sh"]
