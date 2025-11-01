import React, { useState, useEffect } from "react";
import { getDatabase, ref, onValue, push } from "firebase/database";
import { db } from "../firebase";

const ReminderPanel = () => {
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState("");

  useEffect(() => {
    const reminderRef = ref(db, "reminders/");
    onValue(reminderRef, (snapshot) => {
      const data = snapshot.val() || {};
      setReminders(Object.values(data));
    });
  }, []);

  const handleAddReminder = () => {
    if (!newReminder.trim()) return;
    const reminderRef = ref(db, "reminders/");
    push(reminderRef, { text: newReminder, time: new Date().toLocaleTimeString() });
    setNewReminder("");
  };

  return (
    <div className="card">
      <h2>⏰ Reminders</h2>
      <ul>
        {reminders.map((r, i) => (
          <li key={i}>{r.text} – {r.time}</li>
        ))}
      </ul>
      <input
        type="text"
        placeholder="Add new reminder"
        value={newReminder}
        onChange={(e) => setNewReminder(e.target.value)}
      />
      <button onClick={handleAddReminder}>Add</button>
    </div>
  );
};

export default ReminderPanel;
