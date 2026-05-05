import React, { useEffect, useState } from 'react'
import TaskForm from './Components/TaskForm'
import TaskList from './Components/TaskList'
import ProgressTracker from './Components/ProgressTracker'

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks(prev => [...prev, task]);

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // 🗑️ Clear All
  const clearTasks = () => setTasks([]);

  // 🔍 Search + 🎯 Filter logic
  const filteredTasks = tasks
    .filter(task => task.text.toLowerCase().includes(search.toLowerCase()))
    .filter(task => {
      if (filter === "completed") return task.completed;
      if (filter === "pending") return !task.completed;
      return true;
    });

  return (
    <div className="container">
      <h1>TaskTracker</h1>
      <h3><i>“Organize your work, simplify your life.”</i></h3>

      <TaskForm addTask={addTask} />

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🎯 Filter */}
      <div className="filter-controls">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <TaskList
        tasks={filteredTasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgressTracker tasks={tasks} />

      {/* 🗑️ Clear All Button */}
      {tasks.length > 0 && (
        <button onClick={clearTasks} className="clear-btn">
          Clear All Tasks
        </button>
      )}
    </div>
  );
}
