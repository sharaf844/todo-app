// ========================================
// TODO APP - Testing Examples using cURL
// ========================================

// 1. GET ALL TODOS
// curl http://localhost:3000/todos

// 2. GET SPECIFIC TODO
// curl http://localhost:3000/todos/1

// 3. CREATE NEW TODO
// curl -X POST http://localhost:3000/todos \
//   -H "Content-Type: application/json" \
//   -d '{"title":"Buy groceries","completed":false}'

// 4. UPDATE TODO
// curl -X PUT http://localhost:3000/todos/1 \
//   -H "Content-Type: application/json" \
//   -d '{"title":"Buy groceries","completed":true}'

// 5. DELETE TODO
// curl -X DELETE http://localhost:3000/todos/1

// 6. DELETE ALL TODOS
// curl -X DELETE http://localhost:3000/todos

// ========================================
// Using JavaScript Fetch API
// ========================================

// GET all todos
fetch('http://localhost:3000/todos')
  .then(res => res.json())
  .then(data => console.log('All Todos:', data));

// GET specific todo
fetch('http://localhost:3000/todos/1')
  .then(res => res.json())
  .then(data => console.log('Todo 1:', data));

// CREATE new todo
fetch('http://localhost:3000/todos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Write documentation', completed: false })
})
  .then(res => res.json())
  .then(data => console.log('New Todo:', data));

// UPDATE todo
fetch('http://localhost:3000/todos/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Updated title', completed: true })
})
  .then(res => res.json())
  .then(data => console.log('Updated Todo:', data));

// DELETE todo
fetch('http://localhost:3000/todos/1', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log('Deleted:', data));
