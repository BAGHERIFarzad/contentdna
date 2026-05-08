FROM node:20-slim

# Install ffmpeg for media processing
RUN apt-get update && apt-get install -y ffmpeg python3 && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install backend deps
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production

# Build frontend
COPY frontend/package*.json ./frontend/
RUN cd frontend && npm install
COPY frontend/ ./frontend/
RUN cd frontend && npm run build

# Copy backend source
COPY backend/ ./backend/

# Serve frontend static files from backend
RUN cp -r frontend/dist backend/public

# Expose HF Space port
EXPOSE 7860

ENV PORT=7860
ENV NODE_ENV=production

CMD ["node", "backend/index.js"]
