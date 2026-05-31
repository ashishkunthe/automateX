# AutomateX

AutomateX is a workflow automation platform inspired by tools like Zapier and n8n.

Users can create workflows using nodes and edges, execute them asynchronously, and monitor execution history.

---

## Features

### Authentication

- User Registration
- User Login
- JWT Authentication

### Workflow Management

- Create Workflow
- Update Workflow
- Delete Workflow
- Get Single Workflow
- Get All Workflows

### Workflow Engine

- Graph-based execution engine
- Trigger Node
- HTTP Node
- AI Node
- Shared Execution Context
- Node Output Chaining

### Workflow Executions

- Run Workflows
- Store Execution History
- Track Execution Status
- Persist Logs
- Persist Node Outputs

### Queue System

- BullMQ
- Redis-backed queue
- Background execution
- Non-blocking API requests

---

## Tech Stack

### Backend

- Node.js
- Express.js
- TypeScript

### Database

- MongoDB
- Mongoose

### Authentication

- JWT
- bcrypt

### Queue System

- BullMQ
- Redis

### AI

- OpenAI API

---

## Project Structure

src/

├── routes/

├── models/

├── middlewares/

├── engine/

│ ├── executors/

│ ├── parser/

│ └── workflow.engine.ts

├── queue/

├── workers/

├── config/

└── types/

---

## Workflow Example

Trigger Node

↓

HTTP Node

↓

AI Node

The HTTP node fetches data and the AI node consumes the output from previous nodes through the shared execution context.

---

## Execution Flow

User Runs Workflow

↓

Execution Created

↓

BullMQ Job Added

↓

Worker Picks Job

↓

Workflow Engine Executes

↓

Execution Updated

↓

Status Saved

---

## Environment Variables

```env
PORT=8000

MONGO_URI=

JWT_SECRET=

OPENAI_API_KEY=

REDIS_HOST=localhost

REDIS_PORT=6379
```

## Installation

```bash
git clone <repo-url>

cd backend

npm install
```

Run Backend

```bash
npm run dev
```

Run Worker

```bash
npm run build

node dist/workers/workflow.worker.js
```

## Future Improvements

- Scheduled Workflows
- Retry Mechanism
- Webhook Trigger Node
- Email Node
- Delay Node
- Workflow Versioning
- Parallel Node Execution
- Marketplace Templates

## Current Status

MVP Completed

- Authentication
- Workflow CRUD
- Graph Execution Engine
- HTTP Node
- AI Node
- BullMQ Queue Integration
- Execution Tracking
- MongoDB Persistence
