FROM node:22-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install

FROM base AS development
COPY . .
EXPOSE 5173

FROM base AS build
COPY . .
RUN npm run build

FROM caddy:2.8-alpine AS production
COPY --from=build /app/dist /srv
EXPOSE 80
