# Posts REST API

A small REST API for posts built with Express. It was written to practice routing, controllers, middleware, and JSON request handling.

## Features

- Full CRUD for posts
- In-memory data store (no database)
- JSON and URL-encoded body parsing
- Static page served at the root

## Tech stack

- Node.js
- Express 5
- ES modules

## Getting started

```bash
npm install
npm start
```

The API listens on <http://localhost:4000>.

## Endpoints

Base path: `/api/posts`

| Method | Path        | Description        |
| ------ | ----------- | ------------------ |
| GET    | `/`         | List all posts     |
| GET    | `/:id`      | Get one post       |
| POST   | `/`         | Create a post      |
| PUT    | `/:id`      | Update a post      |
| DELETE | `/:id`      | Delete a post      |

### Example

```bash
curl http://localhost:4000/api/posts
curl -X POST http://localhost:4000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","content":"First post"}'
```

## Project structure

```
server.js              App entry point
routes/posts.js        Route definitions
controllers/           Request handlers
public/                Static demo page
```

## Notes

- Data lives in memory and resets on every restart.
- No authentication, validation beyond the title, or persistence.
- Learning project, not production-ready.
