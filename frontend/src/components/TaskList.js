// src/components/TaskList.js
import React, { useEffect, useState } from 'react';
import API from '../services/api';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {
    const res = await API.get('/tasks');
    setTasks(res.data);
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await API.post('/tasks', { title });
    setTitle('');
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container mt-4">
      <form onSubmit={addTask} className="d-flex mb-3">
        <input
          className="form-control me-2"
          placeholder="Add new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn btn-primary">Add</button>
      </form>

      <ul className="list-group">
        {tasks.map((t) => (
          <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
            {t.title}
            <button className="btn btn-danger btn-sm" onClick={() => deleteTask(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
