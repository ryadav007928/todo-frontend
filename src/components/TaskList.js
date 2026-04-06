import React from 'react';
import TaskCard from './TaskCard';

function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return <div className="empty-state">No tasks found. Create your first task.</div>;
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TaskList;
