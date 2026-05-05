import React, { useState } from 'react'

export default function TaskForm({ addTask }) {

  const [task, setTask] = useState('');
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTask({
      text: task,
      priority,
      category,
      dueDate,
      completed: false
    });

    setTask("");
    setPriority("Medium");
    setCategory("General");
    setDueDate("");
  }

  return (
    <form onSubmit={handleSubmit} className='task-form'>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter Your Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </div>

      <div className="options-row">
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>General</option>
          <option>Work</option>
          <option>Personal</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

    </form>
  )
}