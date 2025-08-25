import React, { useState } from "react";
import "./TodoApp.css";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add or update task
  const addTask = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      // Update existing task
      const newTasks = [...tasks];
      newTasks[editIndex].text = input;
      setTasks(newTasks);
      setEditIndex(null);
    } else {
      // Add new task
      setTasks([...tasks, { text: input, completed: false }]);
    }
    setInput("");
  };

  // Toggle complete
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // Remove task
  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Start editing
  const editTask = (index) => {
    setInput(tasks[index].text);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task"
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>{editIndex !== null ? "Update" : "Add"}</button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} className={task.completed ? "completed" : ""}>
            <span onClick={() => toggleTask(index)}>{task.text}</span>
            <div>
              <button className="edit" onClick={() => editTask(index)}>✏️</button>
              <button className="delete" onClick={() => removeTask(index)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
