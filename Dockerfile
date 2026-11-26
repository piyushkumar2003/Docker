# 1. Start from an official lightweight Node.js base image
FROM node:20-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package.json and package-lock.json first (optimizes layer caching)
COPY package*.json ./

# 4. Install dependencies inside the container
RUN npm install

# 5. Copy the rest of your application source code
COPY . .

# 6. Document the port your app listens on
EXPOSE 3000

# 7. Command to start the application when the container launches
CMD ["node", "index.js"]