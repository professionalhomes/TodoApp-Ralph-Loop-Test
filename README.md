# Todo API — Ralph Loop Test

A minimal Todo REST API built with Node.js and Express, with a React frontend for visual validation.

## Project structure

```
.
├── prd/
│   └── todo-prd.md        # Product requirements
├── ralph/
│   └── todo-loop.json     # Ralph loop definition
├── src/
│   └── server.js          # Express API (backend)
└── frontend/
    └── src/
        └── App.tsx        # React UI (frontend)
```

## Running the project

**Backend** (port 4001):
```bash
PORT=4001 node src/server.js
```

**Frontend** (proxies `/todos` to backend):
```bash
cd frontend && npm run dev
```

## API endpoints

| Method | Path              | Description       |
|--------|-------------------|-------------------|
| POST   | /todos            | Create a todo     |
| GET    | /todos            | List all todos    |
| PUT    | /todos/:id/done   | Mark todo as done |

## How this was built

### Loop definition

`ralph/todo-loop.json` defines a 3-step loop run 3 times:

```json
{
  "name": "todo-api-loop",
  "steps": ["architecture", "implementation", "verification"],
  "loops": 3
}
```

### Ralph execution (manual)

The loop was executed manually by Claude Code against `prd/todo-prd.md`:

| Loop | Step           | Outcome                                                  |
|------|----------------|----------------------------------------------------------|
| 1    | Architecture   | Planned `src/server.js` + `package.json`                 |
| 1    | Implementation | Initial Express API with 3 endpoints, in-memory store    |
| 1    | Verification   | Gap found: no input validation on `POST /todos`          |
| 2    | Architecture   | Confirmed single-file structure, noted fix needed        |
| 2    | Implementation | Added `text` validation (400), catch-all 404 handler     |
| 2    | Verification   | Gap found: `PORT` hardcoded, `package.json` missing engines |
| 3    | Architecture   | No structural changes needed                             |
| 3    | Implementation | Added `process.env.PORT`, `engines` field, ran `npm install` |
| 3    | Verification   | All PRD requirements passed — live curl tests confirmed  |

### Visual validation — Chrome add-on

After the API was complete, a React frontend was scaffolded and connected to the backend via a Vite proxy. Visual validation was performed in Chrome using the Claude Code `--chrome` add-on, which rendered the live UI at `http://localhost:5174` and confirmed:

- Status badge transitions (READY → TODO ADDED → TODO COMPLETED → ERROR)
- Todos appear in the list after `POST /todos`
- Checkmark renders after `PUT /todos/:id/done`
- Done button hides once a todo is marked complete

All interactions were verified against live API responses from the backend.

## Definition of done (from PRD)

- [x] Server starts with `node src/server.js`
- [x] `POST /todos` creates a todo
- [x] `GET /todos` lists all todos
- [x] `PUT /todos/:id/done` marks a todo as done
- [x] In-memory storage, no database
- [x] API works with curl
