# Use Node image
FROM node:22

# Create app directory
WORKDIR /app

# Copy files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project
COPY . .

# Build project
RUN npm run build

# Expose port
EXPOSE 3000

# Run app
# CMD ["node", "dist/main.js"]
CMD ["npm", "run", "start:dev"]