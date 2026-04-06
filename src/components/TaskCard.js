import React from 'react';

function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="task-card">
      <div className="task-card-top">
        <div>
          <h3>{task.title}</h3>
          <span className={`status-pill ${task.status}`}>{task.status}</span>
        </div>
        <div className="task-actions">
          <button className="ghost-btn small" onClick={() => onEdit(task)}>Edit</button>
          <button className="danger-btn small" onClick={() => onDelete(task._id)}>Delete</button>
        </div>
      </div>
      <p>{task.description || 'No description added.'}</p>
      <div className="task-meta">
        <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Not set'}</span>
        <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
}

export default TaskCard;
