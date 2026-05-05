import React, { useState } from 'react'

export default function TaskList({ tasks = [], updateTask, deleteTask }) {
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const toggleComplete = (index) => {
    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed
    };
    updateTask(updatedTask, index);
  };

  const startEdit = (index, text) => {
    setEditIndex(index);
    setEditText(text);
  };

  const saveEdit = (index) => {
    if (!editText.trim()) return;
    const updatedTask = { ...tasks[index], text: editText };
    updateTask(updatedTask, index);
    setEditIndex(null);
  };

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index} className={task.completed ? 'completed' : ''}>
          <div>
            {editIndex === index ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <>
                <span>{task.text}</span>
                <small> ({task.priority}, {task.category}) </small>
                {task.dueDate && (
                  <p>📅 Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                )}
              </>
            )}
          </div>

          <div>
            <button onClick={() => toggleComplete(index)}>
              {task.completed ? "Undo" : "Complete"}
            </button>

            {editIndex === index ? (
              <button onClick={() => saveEdit(index)}>Save</button>
            ) : (
              <button onClick={() => startEdit(index, task.text)}>Edit</button>
            )}

            <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
