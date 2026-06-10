import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTask = () => {
    if (input.trim() === '') return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const toggleComplete = (id) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const startEdit = (task) => { setEditId(task.id); setEditText(task.text); };

  const saveEdit = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editText } : t));
    setEditId(null);
    setEditText('');
  };

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Task Manager</h1>

        <div className="input-row">
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />
          <button className="btn-add" onClick={addTask}>Add</button>
        </div>

        <div className="stats">
          <span>{tasks.filter(t => t.completed).length} / {tasks.length} completed</span>
        </div>

        <ul className="task-list">
          {tasks.length === 0 && <p className="empty">No tasks yet. Add one above!</p>}
          {tasks.map(task => (
            <li key={task.id} className={`task-item ${task.completed ? 'done' : ''}`}>
              {editId === task.id ? (
                <div className="edit-row">
                  <input
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit(task.id)}
                  />
                  <button className="btn-save" onClick={() => saveEdit(task.id)}>Save</button>
                </div>
              ) : (
                <div className="task-row">
                  <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
                  <span className="task-text">{task.text}</span>
                  <button className="btn-edit" onClick={() => startEdit(task)}>Edit</button>
                  <button className="btn-delete" onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;