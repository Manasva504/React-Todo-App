import { useState, useEffect } from "react";
import "./App.css";

function App() {
  function addTodo() {
    if (Task === "") {
      return;
    }
    setTodos([
      ...todos,
      {
        text: Task,
        completed: false,
        createdAt: Date.now(),
        timeSpent: 0,
        isRunning: false,
      },
    ]);
    SetTask("");
  }
  const [Task, SetTask] = useState("");
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  function deleteTodo(indexToDelete) {
    setTodos(
      todos.filter((todo, index) => {
        return index !== indexToDelete;
      }),
    );
  }

  function clearAll() {
    setTodos([]);
  }

  function toggleComplete(indexToToggle) {
    setTodos(
      todos.map((todo, index) => {
        if (index === indexToToggle) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        }

        return todo;
      }),
    );
  }

  function toggleTimer(indexToToggle) {
    setTodos(
      todos.map((todo, index) => {
        if (index === indexToToggle) {
          return {
            ...todo,
            isRunning: !todo.isRunning,
          };
        }

        return todo;
      }),
    );
  }

  function addManualTime(indexToUpdate) {
    const minutes = prompt("Enter minutes spent:");

    if (!minutes) return;

    setTodos(
      todos.map((todo, index) => {
        if (index === indexToUpdate) {
          return {
            ...todo,
            timeSpent: todo.timeSpent + Number(minutes) * 60,
          };
        }

        return todo;
      }),
    );
  }
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) => {
          if (todo.isRunning) {
            return {
              ...todo,
              timeSpent: todo.timeSpent + 1,
            };
          }

          return todo;
        }),
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }

  const totalTime = todos.reduce((sum, todo) => {
    return sum + todo.timeSpent;
  }, 0);
  const totalTasks = todos.length;
  const completedTasks = todos.filter((todo) => todo.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  const productivityScore = Math.min(
    100,
    completedTasks * 5 + Math.floor(totalTime / 900),
  );
  const longestTask = todos.reduce(
    (max, todo) => (todo.timeSpent > max.timeSpent ? todo : max),
    { text: "-", timeSpent: 0 },
  );
  return (
    <div className="container">
      <div>
        <h1>Productivity Hub</h1>
        <div className="input-section">
          <input
            className="btn1"
            type="text"
            placeholder="Enter a Task"
            value={Task}
            onChange={(e) => SetTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTodo();
              }
            }}
          />
          <button onClick={addTodo}>Add</button>
          <button className="clear-btn" onClick={clearAll}>
            Delete All
          </button>
        </div>
        <h2>Today's Focus Time: {formatTime(totalTime)}</h2>
        {/* <h2>Today's Focus Time: {formatTime(totalTime)}</h2>
        <div>
          <p>Total Tasks: {totalTasks}</p>

          <p>Completed: {completedTasks}</p>

          <p>Remaining: {activeTasks}</p>

          <p>
            Completion Rate:
            {completionRate}%
          </p>
          <p>
            Productivity Score:
            {productivityScore}/100
          </p>
          <p>
            Longest Focus:
            {longestTask.text}({formatTime(longestTask.timeSpent)})
          </p>
        </div> */}
        <ul>
          {todos.map((todo, index) => (
            <li className="todo-card" key={index}>
              <div className="todo-header">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(index)}
                />

                <h3
                  className="task-title"
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.text}
                </h3>
              </div>

              <p>Added: {new Date(todo.createdAt).toLocaleString()}</p>

              <p>Time: {formatTime(todo.timeSpent)}</p>

              <div className="todo-actions">
                <button onClick={() => addManualTime(index)}>Add Time</button>

                <button onClick={() => toggleTimer(index)}>
                  {todo.isRunning ? "Pause" : "Start"}
                </button>

                <button onClick={() => deleteTodo(index)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
        <footer className="footer">
  © {new Date().getFullYear()} Productivity Hub. Built by Manasva.
</footer>
      </div>
    </div>
  );
}

export default App;
