# Stage 1: Build with Vite
FROM node:22-alpine AS builder
WORKDIR /app
 
COPY package*.json ./
RUN npm install
 
COPY . .
RUN npm run build  # Vite builds to /dist
 
# Stage 2: Serve with http-server
FROM node:22-alpine
WORKDIR /app
 
RUN npm install -g http-server
 
# Copy Vite build output
COPY --from=builder /app/dist /app/dist
 
EXPOSE 8080
CMD ["http-server", "dist", "-p", "8080", "--cors", "-c-1", "--proxy", "http://localhost:8080?"]