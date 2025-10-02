// tests/websocket.test.js
import { Server } from 'http';
import WebSocket from 'ws';
import { setupWebSocket, broadcastIdeas } from '../src/websocket.js';

describe('websocket', () => {
  let server, port;

  beforeAll(done => {
    server = new Server();
    server.listen(() => {
      port = server.address().port;
      setupWebSocket(server);
      done();
    });
  });

  afterAll(done => {
    server.close(done);
  });

  test('setupWebSocket initializes WebSocketServer', done => {
    const ws = new WebSocket(`ws://localhost:${port}`);
    ws.on('open', () => {
      expect(ws.readyState).toBe(WebSocket.OPEN);
      ws.close();
      done();
    });
  });

  test('broadcastIdeas sends ideas to clients', done => {
    const ws = new WebSocket(`ws://localhost:${port}`);
    ws.on('open', () => {
      broadcastIdeas([{ id: 1, text: 'Test', upvotes: 2 }]);
    });
    ws.on('message', msg => {
      const data = JSON.parse(msg);
      expect(data.type).toBe('ideas');
      expect(Array.isArray(data.data)).toBe(true);
      ws.close();
      done();
    });
  });
});
