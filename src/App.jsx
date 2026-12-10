import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setTodos([...todos, { id: Date.now(), text: value, done: false }])
    setText('')
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const remaining = todos.filter((t) => !t.done).length

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <form className="add-form" onSubmit={addTodo}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button
              type="button"
              className="delete"
              onClick={() => deleteTodo(todo.id)}
              aria-label="Delete"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p className="empty">No tasks yet. Add one above.</p>}
      {todos.length > 0 && (
        <p className="summary">
          {remaining} of {todos.length} remaining
        </p>
      )}
    </div>
  )
}

export default App
