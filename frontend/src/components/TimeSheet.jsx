import React, { useEffect, useState } from "react";
import axios from "axios";

const TimesheetReport = () => {
  const [timesheet, setTimesheet] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/timesheet")
      .then((res) => setTimesheet(res.data))
      .catch(() => console.error("Failed to load timesheet"));
  }, []);

  return (
    <div className="card">
      <h2>📅 Daily Timesheet</h2>
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Start</th>
            <th>End</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {timesheet.map((t, i) => (
            <tr key={i}>
              <td>{t.task}</td>
              <td>{t.start}</td>
              <td>{t.end}</td>
              <td>{t.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TimesheetReport;
