import React, { useEffect, useState } from 'react';
import InputField from './InputField';

const initialState = {
  title: '',
  description: '',
  dueDate: '',
  status: 'pending'
};

function formatForInput(date) {
  if (!date) return '';
  return new Date(date).toISOString().slice(0, 10);
}

function TaskForm({ initialTask, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || '',
        description: initialTask.description || '',
        dueDate: formatForInput(initialTask.dueDate),
        status: initialTask.status || 'pending'
      });
    } else {
      setForm(initialState);
    }
  }, [initialTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      dueDate: form.dueDate || null
    });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <InputField label="Title" name="title" value={form.title} onChange={handleChange} placeholder="Enter task title" required />
      <label className="field">
        <span>Description</span>
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Write task description" rows="4" />
      </label>
      <div className="two-col">
        <InputField label="Due Date" type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        <label className="field">
          <span>Status</span>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? 'Saving...' : initialTask ? 'Update Task' : 'Create Task'}
        </button>
        {initialTask ? (
          <button type="button" className="ghost-btn" onClick={onCancel}>
            Cancel Edit
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default TaskForm;
