-- Job Portal Database Schema (SQLite)
-- Run: sqlite3 jobportal.db < schema.sql

CREATE TABLE IF NOT EXISTS companies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  logo_url TEXT,
  open_positions INTEGER DEFAULT 0,
  rating REAL DEFAULT 0.0
);

CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  company_id INTEGER,
  location TEXT,
  type TEXT,
  salary TEXT,
  description TEXT,
  requirements TEXT,
  FOREIGN KEY (company_id) REFERENCES companies (id)
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,  -- hashed in production
  first_name TEXT,
  last_name TEXT,
  role TEXT DEFAULT 'seeker',  -- seeker/employer/admin
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  job_id INTEGER,
  status TEXT DEFAULT 'pending',
  applied_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  resume TEXT,
  cover_letter TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (job_id) REFERENCES jobs(id)
);

-- Sample Companies
INSERT OR IGNORE INTO companies (name, description, logo_url, open_positions, rating) VALUES
('TechCorp', 'Leading tech innovator with 5000+ employees', 'https://via.placeholder.com/60x60/2563eb/ffffff?text=TC', 25, 4.8),
('DesignHub', 'Creative agency specializing in UI/UX', 'https://via.placeholder.com/60x60/7c3aed/ffffff?text=DH', 12, 4.5),
('CloudScale', 'Cloud infrastructure experts', 'https://via.placeholder.com/60x60/059669/ffffff?text=CS', 18, 4.7),
('DataWorks', 'AI and data science leader', 'https://via.placeholder.com/60x60/f59e0b/ffffff?text=DW', 15, 4.9),
('WebInnovate', 'Frontend development specialists', 'https://via.placeholder.com/60x60/10b981/ffffff?text=WI', 22, 4.6),
('API Masters', 'Backend and API experts', 'https://via.placeholder.com/60x60/ef4444/ffffff?text=AM', 10, 4.4);

-- Sample Jobs (company_ids start from 1)
INSERT OR IGNORE INTO jobs (title, company_id, location, type, salary, description, requirements) VALUES
('Senior Full Stack Developer', 1, 'New York', 'Full-time', '$120k - $160k', 'Build scalable web applications using React and Node.js.', '5+ years experience, React, Node.js, AWS knowledge'),
('Product Designer', 2, 'Remote', 'Contract', '$80k - $110k', 'Create beautiful UI/UX designs for mobile and web products.', 'Figma, Adobe XD, 3+ years experience, Portfolio required'),
('DevOps Engineer', 3, 'London', 'Full-time', '$110k - $150k', 'Manage cloud infrastructure and CI/CD pipelines.', 'AWS/GCP, Docker, Kubernetes, Terraform'),
('Data Scientist', 4, 'Remote', 'Full-time', '$130k - $180k', 'Build ML models and analyze large datasets.', 'Python, TensorFlow, PhD preferred, SQL expert'),
('Frontend Developer', 5, 'New York', 'Full-time', '$90k - $130k', 'Develop responsive web interfaces with modern frameworks.', 'React/Vue, TypeScript, Performance optimization'),
('Backend Engineer', 6, 'London', 'Contract', '$100k - $140k', 'Design and implement REST/GraphQL APIs at scale.', 'Node.js/Go, Microservices, Database design');
