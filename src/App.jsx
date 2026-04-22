import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // ➕ ADD TODO
  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      task: task,
    };

    setTodos([...todos, newTodo]); // 👈 IMPORTANT LINE
    setTask(""); // clear input
  };

  // DELETE TODO
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Serverless Todo Demo </h1>

      {/* INPUT */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      {/* ADD BUTTON */}
      <button onClick={addTodo} style={{ marginLeft: "10px" }}>
        Add
      </button>

      {/* TODO LIST */}
      <ul style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "10px" }}>
            {todo.task}

            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;