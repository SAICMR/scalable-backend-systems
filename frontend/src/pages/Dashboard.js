import React, { useEffect, useState } from 'react';
import api from '../api';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    api.get('/tasks', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setTasks(res.data))
      .catch(err => setMessage('Error loading tasks'));
  }, [token]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async e => {
    e.preventDefault();
    try {
  const res = await api.post('/tasks', form, { headers: { Authorization: `Bearer ${token}` } });
      setTasks([...tasks, res.data]);
      setMessage('Task created');
    } catch (err) {
      setMessage('Error creating task');
    }
  };

  const handleUpdate = async (id, completed) => {
    try {
  await api.put(`/tasks/${id}`, { completed }, { headers: { Authorization: `Bearer ${token}` } });
      setTasks(tasks.map(t => t._id === id ? { ...t, completed } : t));
      setMessage('Task updated');
    } catch (err) {
      setMessage('Error updating task');
    }
  };

  const handleDelete = async id => {
    try {
  await api.delete(`/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setTasks(tasks.filter(t => t._id !== id));
      setMessage('Task deleted');
    } catch (err) {
      setMessage('Error deleting task');
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <form onSubmit={handleCreate}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <button type="submit">Add Task</button>
      </form>
      <div>{message}</div>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.title} - {task.completed ? 'Done' : 'Pending'}
            <button onClick={() => handleUpdate(task._id, !task.completed)}>
              Mark {task.completed ? 'Pending' : 'Done'}
            </button>
            <button onClick={() => handleDelete(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
