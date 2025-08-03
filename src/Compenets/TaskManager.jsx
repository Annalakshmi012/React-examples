import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useReducer,
  useMemo,
  useCallback,
  createContext,
} from "react";

// 1️⃣ Context to share tasks globally
const TaskContext = createContext();

// 2️⃣ Reducer for complex state management
function taskReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), text: action.payload }];
    case "DELETE":
      return state.filter((task) => task.id !== action.payload);
    default:
      return state;
  }
}

function TaskManager() {
  // useReducer instead of useState for better state handling
  const [tasks, dispatch] = useReducer(taskReducer, []);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      <h2>Task Manager</h2>
      <AddTask />
      <TaskList />
      <TaskCount />
    </TaskContext.Provider>
  );
}

// Component to add tasks
function AddTask() {
  const { dispatch } = useContext(TaskContext); // 4️⃣ useContext to access global state
  const inputRef = useRef(); // 3️⃣ useRef to access DOM input

  const handleAdd = () => {
    const value = inputRef.current.value;
    if (value.trim()) {
      dispatch({ type: "ADD", payload: value });
      inputRef.current.value = "";
    }
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Enter task" />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

// Component to show tasks
function TaskList() {
  const { tasks, dispatch } = useContext(TaskContext);

  // useCallback to avoid recreating delete function on every render
  const handleDelete = useCallback(
    (id) => {
      dispatch({ type: "DELETE", payload: id });
    },
    [dispatch]
  );

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {task.text}
          <button onClick={() => handleDelete(task.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

// Component to show total count
function TaskCount() {
  const { tasks } = useContext(TaskContext);

  // useMemo to optimize calculation
  const count = useMemo(() => tasks.length, [tasks]);

  // useEffect to log when task count changes
  useEffect(() => {
    console.log(`Task count updated: ${count}`);
  }, [count]);

  return <p>Total Tasks: {count}</p>;
}

export default TaskManager;
