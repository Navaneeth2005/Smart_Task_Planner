-- ============================================
-- Smart Task Planner - Database Schema
-- Run this in pgAdmin Query Tool
-- ============================================

-- Drop existing tables (for fresh setup)
DROP TABLE IF EXISTS tasks CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TASKS TABLE
-- ============================================
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    deadline DATE NOT NULL,
    priority VARCHAR(20) DEFAULT 'Low',
    status VARCHAR(20) DEFAULT 'pending',
    is_habit BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_deadline ON tasks(deadline);
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_created_at ON tasks(created_at);

-- ============================================
-- SAMPLE DATA (Optional - Uncomment to use)
-- ============================================
-- INSERT INTO users (username, email, password) VALUES 
-- ('demo', 'demo@example.com', 'demo123');

-- INSERT INTO tasks (user_id, title, description, deadline, priority, status) VALUES 
-- (1, 'Complete Project Report', 'Finish the annual project report', '2024-01-15', 'High', 'pending'),
-- (1, 'Team Meeting', 'Weekly sync with team', '2024-01-10', 'Medium', 'pending'),
-- (1, 'Code Review', 'Review pull requests', '2024-01-20', 'Low', 'pending');

-- ============================================
-- VERIFY TABLES
-- ============================================
-- SELECT * FROM users;
-- SELECT * FROM tasks;
