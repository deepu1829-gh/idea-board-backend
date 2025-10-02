import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import ideaRoutes from './routes/ideaRoutes.js';
import { ensureTable, getAllIdeas } from './models/ideaModel.js';
import { setupWebSocket, broadcastIdeas } from './websocket.js';

// Load environment variables early
dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST'],
}));
app.use(express.json());

// Ensure table creation is handled robustly
(async () => {
  try {
    await ensureTable();
  } catch (err) {
    console.error('Error creating table:', err);
  }
})();

const server = http.createServer(app);
setupWebSocket(server);

app.use('/', ideaRoutes);

// Centralized error handler
function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
app.use(errorHandler);

const port = process.env.PORT || 4000;
server.listen(port, () => {
  console.log(`Idea Board backend running on port ${port}`);
});
