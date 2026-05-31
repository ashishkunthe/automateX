# AutomateX API Documentation

Base URL:

http://localhost:8000

---

# Authentication

## Register User

POST /auth/register

### Request Body

```json
{
  "username": "ashish",
  "email": "ash@gmail.com",
  "password": "password123"
}
```

### Success Response

```json
{
  "message": "user registration completed",
  "token": "jwt_token"
}
```

---

## Login User

POST /auth/login

### Request Body

```json
{
  "email": "ash@gmail.com",
  "password": "password123"
}
```

### Success Response

```json
{
  "message": "login successful",
  "token": "jwt_token"
}
```

---

# Authorization

All protected routes require:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

# Workflow APIs

## Create Workflow

POST /workflows

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Request Body

```json
{
  "name": "Article Summarizer",
  "nodes": [
    {
      "id": "1",
      "type": "trigger"
    },
    {
      "id": "2",
      "type": "http",
      "data": {
        "url": "https://jsonplaceholder.typicode.com/posts/1"
      }
    },
    {
      "id": "3",
      "type": "ai",
      "data": {
        "prompt": "Summarize this article"
      }
    }
  ],
  "edges": [
    {
      "source": "1",
      "target": "2"
    },
    {
      "source": "2",
      "target": "3"
    }
  ]
}
```

### Success Response

```json
{
  "message": "workflow created",
  "id": "workflow_id"
}
```

---

## Get All Workflows

GET /workflows

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "message": "Workflows fetched successfuly",
  "workflows": []
}
```

---

## Get Workflow By ID

GET /workflows/:id

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "message": "workflow fetched",
  "workflow": {}
}
```

---

## Update Workflow

PATCH /workflows/:id

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Request Body

```json
{
  "name": "Updated Workflow Name"
}
```

### Success Response

```json
{
  "message": "updation successful"
}
```

---

## Delete Workflow

DELETE /workflows/:id

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "message": "delete successful"
}
```

---

# Workflow Execution APIs

## Run Workflow

POST /workflows/:workflowId/run

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "message": "Workflow queued successfully",
  "executionId": "execution_id"
}
```

---

## Get Workflow Executions

GET /workflows/:workflowId/executions

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "executions": []
}
```

---

# Execution APIs

## Get All Executions

GET /executions

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "message": "Executions",
  "executions": []
}
```

---

## Get Execution By ID

GET /executions/:executionId

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Success Response

```json
{
  "message": "execution found",
  "execution": {
    "_id": "execution_id",
    "workflowId": "workflow_id",
    "userId": "user_id",
    "status": "success",
    "logs": [],
    "nodeOutputs": {},
    "startedAt": "2025-01-01T00:00:00.000Z",
    "completedAt": "2025-01-01T00:00:10.000Z"
  }
}
```

---

# Execution Status Values

```txt
pending
running
success
failed
```

---

# Supported Node Types

```txt
trigger
http
ai
```

---

# Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- BullMQ
- Redis
- OpenAI
- JWT
- bcrypt
