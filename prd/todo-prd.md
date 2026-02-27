# Todo API PRD

## Goal

Build a minimal REST API for managing todos.

## Requirements

The API must allow:

1. Creating a todo
2. Listing todos
3. Marking a todo as completed

## API Endpoints

POST /todos
Request:
{
 "text": "Buy milk"
}

GET /todos

PUT /todos/:id/done

## Storage

Use in-memory storage.

No database required.

## Technology

Node.js
Express

## Definition of Done

Server starts with:

node src/server.js

API works with curl or Postman.