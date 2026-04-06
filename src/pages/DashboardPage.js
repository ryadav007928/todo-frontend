import React, { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useAuth } from '../context/AuthContext';
import { createTask, deleteTask, getTasks, updateTask } from '../services/taskService';

function DashboardPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      setPageLoading(true);
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch tasks');
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (payload) => {
    setLoading(true);
    setError('');
    setMessage('');
    try {
      if (editingTask) {
        const data = await updateTask(editingTask._id, payload);
        setTasks((prev) => prev.map((task) => (task._id === editingTask._id ? data.task : task)));
        setEditingTask(null);
        setMessage('Task updated successfully.');
      } else {
        const data = await createTask(payload);
        setTasks((prev) => [data.task, ...prev]);
        setMessage('Task created successfully.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save task');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm('Are you sure you want to delete this task?');
    if (!ok) return;

    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      if (editingTask && editingTask._id === id) {
        setEditingTask(null);
      }
      setMessage('Task deleted successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete task');
    }
  };

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <div className="brand-badge">Todo Manager</div>
          <h1>Hello, {user?.name || 'User'}</h1>
          <p>Track, update and manage your daily tasks easily.</p>
        </div>
        <button className="ghost-btn" onClick={logout}>Logout</button>
      </header>

      <div className="dashboard-grid">
        <section className="panel form-panel">
          <div className="panel-head">
            <h2>{editingTask ? 'Edit Task' : 'Create Task'}</h2>
            <p>{editingTask ? 'Update your selected task details.' : 'Add a new task with title, description and due date.'}</p>
          </div>
          <TaskForm initialTask={editingTask} onSubmit={handleSubmit} onCancel={() => setEditingTask(null)} loading={loading} />
        </section>

        <section className="panel list-panel">
          <div className="panel-head">
            <h2>Your Tasks</h2>
            <p>Total tasks: {tasks.length}</p>
          </div>
          {message ? <div className="alert success-alert">{message}</div> : null}
          {error ? <div className="alert error-alert">{error}</div> : null}
          {pageLoading ? <div className="page-center inside-panel">Loading tasks...</div> : <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={handleDelete} />}
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
