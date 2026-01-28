// src/ReactTodo.js
import React, { useState } from 'react';

export default function ReactTodo() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);

  const addItem = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems([...items, trimmed]);
    setText('');
  };

  return (
    <div>
      <h2>React TODO</h2>

      <div style={{ marginBottom: '1rem' }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={addItem} style={{ marginLeft: '0.5rem' }}>
          Add
        </button>
      </div>

      <ul>
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
