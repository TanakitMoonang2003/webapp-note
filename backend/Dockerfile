FROM node:22-alpine

# Set working dir
WORKDIR /app

# Copy package.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build app
RUN npm run build

# Expose port
EXPOSE 3001

# Start app
CMD ["npm", "start"]
