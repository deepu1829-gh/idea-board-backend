// src/websocket.js
import { WebSocketServer } from 'ws';

let wss;

export function setupWebSocket(server) {
  wss = new WebSocketServer({ server });

  wss.on('connection', ws => {
    ws.on('message', msg => {
      // Optionally handle incoming messages
    });
  });
}

export function broadcastIdeas(ideas) {
  if (!wss) return;
  const payload = JSON.stringify({ type: 'ideas', data: ideas });
  wss.clients.forEach(client => {
    if (client.readyState === client.OPEN) {
      client.send(payload);
    }
  });
}
