import React from 'react'

export default function ProgressTracker({ tasks = [] }) {
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;

  const progress =
    totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  return (
    <div className="progress-tracker">
      <p>
        {completedTasks} of {totalTasks} tasks completed ({Math.round(progress)}%)
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${progress}%`,
            backgroundColor:
              progress < 40 ? "red" :
              progress < 80 ? "orange" :
              "green"
          }}
        >
          <span className="progress-text">
            {Math.round(progress)}%
          </span>
        </div>
      </div>
    </div>
  );
}
