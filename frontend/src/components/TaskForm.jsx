import React, { useState } from "react";
import { addTask } from "../services/api";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");

  const handleAdd = async () => {
    if (!title) return alert("Enter a task title!");
    await addTask({
      title,
      start_time: new Date(),
      end_time: new Date(),
      description: ""
    });
    setTitle("");
    alert("✅ Task added successfully!");
    onTaskAdded();
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}
