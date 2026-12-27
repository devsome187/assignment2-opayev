# Assignment 2 — Contacts API

**Author:** Abylay Opayev
**Group:** SE-2534
**Student ID (last digits):** ____
**Variant:** contacts

REST API for managing contacts, built with Node.js and Express 5 (CommonJS, async/await).

## Getting Started

```bash
npm install     # install dependencies
npm start       # start the server (node src/server.js)
npm run dev     # start with auto-reload (nodemon)
```

The server runs on `http://localhost:3000` by default (override with the `PORT` environment variable).

## Endpoints

| Method | Path                | Description                          | Success | Errors        |
|--------|---------------------|--------------------------------------|---------|---------------|
| GET    | `/`                 | API info (resource, version)         | 200     | —             |
| GET    | `/api/contacts`     | List all contacts (filter `?group=`) | 200     | —             |
| POST   | `/api/contacts`     | Create a contact                     | 201     | 400, 405      |
| GET    | `/api/contacts/:id` | Get one contact                      | 200     | 404, 405      |
| PUT    | `/api/contacts/:id` | Full update                          | 200     | 400, 404, 405 |
| PATCH  | `/api/contacts/:id` | Partial update                       | 200     | 400, 404, 405 |
| DELETE | `/api/contacts/:id` | Delete a contact                     | 204     | 404, 405      |

Unknown paths return 404 JSON; unsupported methods on known paths return 405 with an `Allow` header.

## Architecture

The project follows a simple MVC structure. Routes (`src/routes/contacts.routes.js`) only map HTTP methods to controller functions and handle 405 responses via `router.route().all()`. Controllers (`src/controllers/contacts.controller.js`) read from `req` and shape `res` responses, delegating all business logic to the model. The model (`src/models/contacts.model.js`) is the only layer that touches the filesystem (`fs/promises`) and performs validation. Cross-cutting concerns — request IDs, logging, JSON body parsing, 404 handling and the error handler — live in `src/middleware/` and are wired in `src/app.js` in a strict order.

## What Express replaced

Four things that would require manual work with raw Node.js `http`, which Express takes care of:

1. **Manual URL parsing** — Express matches paths and parameters (`:id`) and parses query strings automatically.
2. **Reading request streams** — `express.json()` consumes and parses the request body stream for you.
3. **`http.createServer` boilerplate** — Express provides a router, middleware pipeline and response helpers instead of a raw server callback.
4. **Handling 404/405 manually** — middleware (`notFound`, `router.all()`) and the error handler centralize error responses as JSON.

## AI Statement

No AI tools were used.