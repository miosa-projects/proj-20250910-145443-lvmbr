# Task Manager API

A simple RESTful API for managing tasks built with Node.js, Express, and PostgreSQL.

## Features
- CRUD operations for tasks
- Filtering by completion status and priority
- Pagination
- Input validation
- Docker support

## Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up PostgreSQL and create database:
   ```bash
   psql -U postgres -f schema.sql
   ```
4. Configure environment:
   ```bash
   cp .env.example .env
   # edit .env
   ```
5. Run:
   ```bash
   npm run dev
   ```

## Docker

```bash
docker build -t task-api .
docker run -p 3000:3000 --env-file .env task-api
```

## Test

```bash
npm test
```

## API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | /api/tasks       | List tasks         |
| POST   | /api/tasks       | Create task        |
| GET    | /api/tasks/:id   | Get task           |
| PUT    | /api/tasks/:id   | Update task        |
| DELETE | /api/tasks/:id   | Delete task        |

## License
MIT