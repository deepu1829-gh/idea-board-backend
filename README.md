# Idea Board Backend

A Node.js (Express) + PostgreSQL backend for the Idea Board project.

## Features
- REST API for ideas and upvotes
- Real-time sync via WebSocket
- PostgreSQL persistence
- Containerized with Docker

## Getting Started (Local)

1. **Clone the repo:**
   ```bash
   git clone <your-repo-url>
   cd idea-board-backend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment:**
   - Copy `.env` and set DB credentials (see sample in repo)
4. **Run locally:**
   ```bash
   npm start
   ```
   Backend runs on [http://localhost:4000](http://localhost:4000)

## Docker Compose
1. Make sure you have Docker installed.
2. In the project root, run:
   ```bash
   docker-compose up --build
   ```
   - Starts backend and PostgreSQL

## Kubernetes (Optional)
- See `deployment.yaml`, `service.yaml`, `ingress.yaml` for manifests.

## API Endpoints
- `GET /ideas` — List all ideas
- `POST /ideas` — Create a new idea
- `POST /ideas/:id/upvote` — Upvote an idea

## WebSocket
- Connect to `ws://localhost:4000` for real-time board updates
- Broadcasts all idea changes and upvotes

## Running Unit Tests

To run backend unit tests and see code coverage:

```bash
npm install
npx jest --coverage
```

Test files are organized in the `tests/` directory, mirroring the `src/` structure:
- `tests/controllers/ideaController.test.js`
- `tests/models/ideaModel.test.js`
- `tests/websocket.test.js`

All tests should pass and coverage will be reported in the terminal and `coverage/` folder.

## Project Structure
- `src/index.js` — App entry
- `src/controllers/ideaController.js` — API logic
- `src/models/ideaModel.js` — DB logic
- `src/websocket.js` — WebSocket server

---
For frontend setup, see [idea-board-ui/README.md](../idea-board-ui/README.md)
