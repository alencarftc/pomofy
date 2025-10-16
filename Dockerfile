FROM node:22-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

FROM base AS builder
COPY package.json pnpm-lock.yaml next.config.ts tsconfig.json ./
RUN corepack enable && corepack prepare pnpm@10.21.0 --activate && pnpm i --frozen-lockfile
COPY . .
RUN corepack enable pnpm && pnpm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV PORT=80
COPY --from=builder /app/.next/standalone/ ./
COPY --from=builder /app/.next/static/ ./.next/static/
COPY --from=builder /app/public/ ./public/
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs || true
USER nextjs
EXPOSE 80
CMD ["node", "server.js"]