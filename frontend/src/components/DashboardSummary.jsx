import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";
import axios from "axios";

const COLORS = ["#00C49F", "#FF8042", "#0088FE", "#FFBB28"];

const DashboardSummary = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/summary")
      .then((res) => setChartData(res.data))
      .catch(() => console.error("Failed to load summary"));
  }, []);

  return (
    <div className="card">
      <h2>📊 Productivity Summary</h2>
      <PieChart width={400} height={250}>
        <Pie
          dataKey="value"
          data={chartData}
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
};

export default DashboardSummary;
