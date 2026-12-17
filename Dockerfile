# サイトを build し、nginx で返す。Cloud Run の入口は 8080

FROM node:24-slim AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY tsconfig.json vite.config.ts postcss.config.cjs ./
COPY project/ ./project/
# DEPLOY_BASE を渡さないので、サブドメインの直下（/）で動く build になる
RUN npm run build

# root では動かさない nginx（8080 で待つ）
FROM nginxinc/nginx-unprivileged:1.30-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/project/dist /usr/share/nginx/html
