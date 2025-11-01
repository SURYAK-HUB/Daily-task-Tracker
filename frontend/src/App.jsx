import React from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ReminderPanel from "./components/ReminderPanel";
import TimesheetReport from "./components/TimesheetReport";
import DashboardSummary from "./components/DashboardSummary";

function App() {
  return (
    <div className="container">
      <h1>🗓 Daily Task Tracker</h1>
      <div className="grid">
        <TaskForm />
        <TaskList />
        <ReminderPanel />
        <DashboardSummary />
        <TimesheetReport />
      </div>
    </div>
  );
}

export default App;
