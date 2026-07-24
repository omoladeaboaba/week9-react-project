import { useMemo, useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Review React testing notes', done: false },
  { id: 2, title: 'Write a small app demo', done: true },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');

  const remainingCount = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks],
  );

  const addTask = (event) => {
    event.preventDefault();
    const trimmedTask = newTask.trim();

    if (!trimmedTask) {
      return;
    }

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title: trimmedTask, done: false },
    ]);
    setNewTask('');
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const removeTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  return (
    <main className="app-shell">
      <section aria-label="Todo app demo">
        <h1>React Testing Internship Demo</h1>
        <p>
          Tasks remaining:{' '}
          <span className="task-counter">{remainingCount}</span>
        </p>

        <form onSubmit={addTask}>
          <label htmlFor="task-input">New task</label>
          <input
            id="task-input"
            type="text"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Add a task"
          />
          <button type="submit">Add task</button>
        </form>

        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                aria-label={`Toggle ${task.title}`}
              />
              <span>{task.title}</span>
              <button type="button" onClick={() => removeTask(task.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
