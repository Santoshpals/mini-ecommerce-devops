# Stage 1: Build React app
FROM node:16 as build

WORKDIR /app

# Copy package.json and package-lock.json first
COPY package.json package-lock.json* ./

# Install dependencies inside the container
RUN npm install --legacy-peer-deps

# Copy all frontend code
COPY . .

# Build the React app
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine

# Copy the build folder to Nginx
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 3000 or the one you chose
EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
