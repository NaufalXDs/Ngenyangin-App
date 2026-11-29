FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN DATABASE_URL="mysql://x:x@localhost:3306/x" npx prisma generate
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN DATABASE_URL="mysql://x:x@localhost:3306/x" npx prisma generate

EXPOSE 3000
CMD ["sh", "-c", "npx prisma db push && node dist/main.js"]