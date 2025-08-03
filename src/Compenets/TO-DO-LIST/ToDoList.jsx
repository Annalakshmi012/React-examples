import React, { useState } from 'react';

const ToDoList = () => {
  const [list, setList] = useState([]);
  const [input, setInput] = useState('');
  const [completed, setCompleted] = useState([]); // ✅ to track completed tasks

  const addTask = () => {
    if (input.trim() === '') return;
    const newList = [...list, input];
    setList(newList);
    setInput('');
  };

  const deleteTask = (indexToDelete) => {
    const updatedList = list.filter((_, index) => index !== indexToDelete);
    setList(updatedList);

    // Remove from completed as well (if exists)
    const updatedCompleted = completed.filter((i) => i !== indexToDelete);
    setCompleted(updatedCompleted);
  };

  const completeTask = (index) => {
    if (completed.includes(index)) {
      // Unmark if already completed
      setCompleted(completed.filter((i) => i !== index));
    } else {
      setCompleted([...completed, index]);
    }
  };

  return (
    <div>
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Add task"
        onChange={(e) => setInput(e.target.value)}
        value={input}
      />
      <button onClick={addTask}>Submit</button>

      <ul>
        {list.map((task, index) => (
          <li key={index}>
            <span
              style={{
                color: completed.includes(index) ? 'green' : 'black',
                textDecoration: completed.includes(index) ? 'line-through' : 'none'
              }}
            >
              {task}
            </span>
            <button onClick={() => deleteTask(index)} style={{ marginLeft: '10px' }}>
              Delete
            </button>
            <button onClick={() => completeTask(index)} style={{ marginLeft: '5px' }}>
              {completed.includes(index) ? 'Undo' : 'Complete'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoList;
