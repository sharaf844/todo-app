# Simple Todo App - CRUD Operations in Node.js

A lightweight Express.js todo application with complete CRUD (Create, Read, Update, Delete) operations.

## Features

- ✅ Create new todos
- ✅ Read all todos or specific todo
- ✅ Update todo title and completion status
- ✅ Delete individual todos or all todos
- ✅ CORS enabled for frontend integration
- ✅ In-memory data storage (no database required)

## Project Structure

```
todo-app/
├── package.json      # Project dependencies
├── server.js         # Main Express server with CRUD routes
├── examples.js       # cURL and Fetch API examples
└── README.md         # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the App

Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### 1. Get All Todos
```
GET /todos
Response: Array of all todos
```

### 2. Get Specific Todo
```
GET /todos/:id
Response: Single todo object or 404 error
```

### 3. Create Todo
```
POST /todos
Body: { "title": "string", "completed": boolean (optional) }
Response: Created todo object with id
```

### 4. Update Todo
```
PUT /todos/:id
Body: { "title": "string (optional)", "completed": boolean (optional) }
Response: Updated todo object
```

### 5. Delete Todo
```
DELETE /todos/:id
Response: Deleted todo object
```

### 6. Delete All Todos
```
DELETE /todos
Response: { "message": "All todos deleted" }
```

## Testing with cURL

### Get all todos
```bash
curl http://localhost:3000/todos
```

### Create a new todo
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","completed":false}'
```

### Update a todo
```bash
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk and eggs","completed":true}'
```

### Delete a todo
```bash
curl -X DELETE http://localhost:3000/todos/1
```

## Testing with JavaScript

See `examples.js` for Fetch API examples.

## Todo Object Structure

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "completed": false
}
```

## Notes

- IDs are auto-generated starting from 1
- Data is stored in-memory (resets on server restart)
- For production use, consider adding a database (MongoDB, PostgreSQL, etc.)
- The app includes CORS support for cross-origin requests

## Future Enhancements

- Add database (MongoDB/PostgreSQL)
- Add request validation middleware
- Add error handling middleware
- Add authentication/authorization
- Add todo filtering and sorting
- Add file persistence
