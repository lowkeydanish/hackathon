# Stage 1 — install dependencies
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --silent --no-progress

# Stage 2 — build the production bundle
FROM deps AS build
COPY . .
RUN npm run build

# Stage 3 — serve with nginx
FROM nginx:alpine AS runtime
WORKDIR /usr/share/nginx/html
COPY --from=build /app/build ./
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]

