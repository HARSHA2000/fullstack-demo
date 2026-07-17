-- Run this file first to create the database and table
-- Usage: mysql -u root -p < schema.sql

CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- A couple of sample rows so the table isn't empty on first run
INSERT INTO students (name, course, email) VALUES
('Ravi Kumar', 'BCA', 'ravi@example.com'),
('Anita Sharma', 'BCA', 'anita@example.com');
