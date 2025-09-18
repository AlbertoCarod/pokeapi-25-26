## Build stage
FROM node:18-alpine AS build
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production

# Copy source
COPY . .

## Final image
FROM node:18-alpine
WORKDIR /app

# Create non-root user
RUN addgroup -S app && adduser -S -G app app

# Copy only production node_modules and built sources
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/index.js ./index.js
COPY --from=build /app/package.json ./package.json

USER app
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "index.js"]
