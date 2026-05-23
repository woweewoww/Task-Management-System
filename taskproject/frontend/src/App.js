import React, { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const response = await fetch("http://127.0.0.1:8000/api/tasks/");
    const data = await response.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!title.trim()) return;

    await fetch("http://127.0.0.1:8000/api/tasks/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        is_completed: false,
      }),
    });

    setTitle("");
    fetchTasks();
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f5e6d3",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
    },

    card: {
      backgroundColor: "#fff3e6",
      padding: "25px",
      borderRadius: "12px",
      width: "420px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    },

    title: {
      textAlign: "center",
      color: "#5a3e2b",
      marginBottom: "20px",
    },

    inputContainer: {
      display: "flex",
      gap: "10px",
      marginBottom: "20px",
    },

    input: {
      flex: 1,
      padding: "10px",
      border: "1px solid #a67c52",
      borderRadius: "6px",
      outline: "none",
    },

    button: {
      padding: "10px 15px",
      backgroundColor: "#8b5e3c",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    },

    list: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },

    taskItem: {
      backgroundColor: "#fce9d6",
      marginBottom: "10px",
      padding: "12px",
      borderRadius: "8px",
      borderLeft: "5px solid #8b5e3c",
      color: "#4b2e1e",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Task Manager</h1>

        {/* ADD TASK */}
        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Enter task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />

          <button onClick={addTask} style={styles.button}>
            Add
          </button>
        </div>

        {/* TASK LIST */}
        <ul style={styles.list}>
          {tasks.map((task) => (
            <li key={task.id} style={styles.taskItem}>
              {task.title} —{" "}
              <strong>
                {task.is_completed ? "Completed" : "Pending"}
              </strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;