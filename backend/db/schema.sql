CREATE DATABASE IF NOT EXISTS task_tracker;

USE task_tracker;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  start_time DATETIME,
  end_time DATETIME,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE timesheets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  date DATE,
  total_hours FLOAT,
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
