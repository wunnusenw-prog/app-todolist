
import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  // Create
  const addTodo = () => {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
    };

    setTodos([...todos, newTodo]);
    setText("");
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Edit
  const startEdit = (todo) => {
    setEditId(todo.id);
    setText(todo.text);
  };

  // Update
  const updateTodo = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editId ? { ...todo, text: text } : todo
      )
    );

    setEditId(null);
    setText("");
  };

  return (
    <div className="container">
      <h1>📝 Todo List</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="เพิ่มรายการ..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {editId ? (
          <button className="update-btn" onClick={updateTodo}>
            Update
          </button>
        ) : (
          <button className="add-btn" onClick={addTodo}>
            Add
          </button>
        )}
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span className="todo-text">{todo.text}</span>

            <div className="btn-group">
              <button
                className="edit-btn"
                onClick={() => startEdit(todo)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;