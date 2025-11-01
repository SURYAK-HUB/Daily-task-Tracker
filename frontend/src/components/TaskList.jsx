import React, { useEffect, useState } from "react";
import { getTasks } from "../services/api";

export default function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks().then(res => setTasks(res.data));
  }, [refresh]);

  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>
          <b>{t.title}</b> — {t.status}
        </li>
      ))}
    </ul>
  );
}
