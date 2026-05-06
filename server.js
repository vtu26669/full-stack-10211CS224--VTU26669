const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 3000;
const dbPath = path.join(__dirname, 'jobportal.db');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));  // Serve static frontend files

// Init DB
const db = new sqlite3.Database(dbPath);

// API Routes
// GET /api/jobs - All jobs with company info
app.get('/api/jobs', (req, res) => {
  db.all(`
    SELECT j.*, c.name as company, c.logo_url as companyLogo 
    FROM jobs j 
    JOIN companies c ON j.company_id = c.id
    ORDER BY j.id
  `, (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    // Transform requirements to array
    const jobs = rows.map(job => ({
      ...job,
      requirements: job.requirements ? job.requirements.split(',') : []
    }));
    res.json(jobs);
  });
});

// GET /api/companies
app.get('/api/companies', (req, res) => {
  db.all('SELECT * FROM companies ORDER BY name', (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

// POST /api/register
app.post('/api/register', async (req, res) => {
  const { email, password, first_name, last_name } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    db.run(
      'INSERT INTO users (email, password_hash, first_name, last_name) VALUES (?, ?, ?, ?)',
      [email, hash, first_name, last_name],
      function(err) {
        if (err) return res.status(400).json({error: 'User exists'});
        res.json({ id: this.lastID, message: 'Registered successfully' });
      }
    );
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

// POST /api/login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err || !user) return res.status(401).json({error: 'Invalid credentials'});
    
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({error: 'Invalid credentials'});
    
    res.json({ 
      id: user.id, 
      email: user.email,
      role: user.role,
      message: 'Login successful',
      token: 'demo-jwt-' + user.id  // Production: real JWT
    });
  });
});

// GET /api/applications - List all applications (admin)
app.get('/api/applications', (req, res) => {
  db.all(`
    SELECT 
      a.*, a.status,
      u.first_name || ' ' || u.last_name as applicant_name,
      u.email as applicant_email,
      j.title as job_title,
      c.name as company_name
    FROM applications a
    JOIN users u ON a.user_id = u.id
    JOIN jobs j ON a.job_id = j.id
    JOIN companies c ON j.company_id = c.id
    ORDER BY a.applied_date DESC
  `, (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

// POST /api/applications - Submit application
app.post('/api/applications', (req, res) => {
  const { user_id, job_id, resume, cover_letter } = req.body;
  db.run(
    'INSERT INTO applications (user_id, job_id, resume, cover_letter) VALUES (?, ?, ?, ?)',
    [user_id, job_id, resume || '', cover_letter || ''],
    function(err) {
      if (err) return res.status(400).json({error: err.message});
      res.json({ id: this.lastID, message: 'Application submitted' });
    }
  );
});

// PUT /api/applications/:id - Update application status (admin)
app.put('/api/applications/:id', (req, res) => {
  const { status } = req.body;
  const id = parseInt(req.params.id);
  if (!['pending', 'reviewed', 'shortlisted', 'rejected'].includes(status)) {
    return res.status(400).json({error: 'Invalid status. Must be: pending, reviewed, shortlisted, rejected'});
  }
  db.run('UPDATE applications SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) return res.status(400).json({error: err.message});
    if (this.changes === 0) return res.status(404).json({error: 'Application not found'});
    res.json({ message: `Status updated to ${status}`, application_id: id, changes: this.changes });
  });
});

// POST /api/jobs - Post new job (admin)
app.post('/api/jobs', (req, res) => {
  const { title, company_id, location, type, salary, description, requirements } = req.body;
  if (!title || !company_id || !location || !type || !salary) {
    return res.status(400).json({error: 'Missing required fields'});
  }
  db.run(
    `INSERT INTO jobs (title, company_id, location, type, salary, description, requirements) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, parseInt(company_id), location, type, salary, description || '', requirements || ''],
    function(err) {
      if (err) return res.status(400).json({error: err.message});
      res.json({ id: this.lastID, message: 'Job posted successfully' });
    }
  );
});

// GET /api/users/:id/applications - User's own applications
app.get('/api/users/:id/applications', (req, res) => {
  const userId = parseInt(req.params.id);
  db.all(`
    SELECT 
      a.*,
      j.title as job_title,
      j.location,
      j.salary,
      c.name as company_name,
      c.logo_url as company_logo
    FROM applications a
    JOIN jobs j ON a.job_id = j.id
    JOIN companies c ON j.company_id = c.id
    WHERE a.user_id = ?
    ORDER BY a.applied_date DESC
  `, [userId], (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows || []);
  });
});

// GET /api/jobs/:id - Get single job details
app.get('/api/jobs/:id', (req, res) => {
  const jobId = parseInt(req.params.id);
  db.get(`
    SELECT j.*, c.name as company, c.logo_url as companyLogo 
    FROM jobs j 
    JOIN companies c ON j.company_id = c.id
    WHERE j.id = ?
  `, [jobId], (err, row) => {
    if (err) return res.status(500).json({error: err.message});
    if (!row) return res.status(404).json({error: 'Job not found'});
    const job = {
      ...row,
      requirements: row.requirements ? row.requirements.split(',').map(r => r.trim()) : []
    };
    res.json(job);
  });
});

// GET /api/users-stats - Admin stats
app.get('/api/users-stats', (req, res) => {
  db.get('SELECT COUNT(*) as total_users FROM users', (err, row) => {
    if (err) return res.status(500).json({error: err.message});
    res.json({
      total_users: row.total_users,
      registered_today: 0,
      active_sessions: 'N/A (client-side)'
    });
  });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Init server
app.listen(PORT, () => {
  console.log(`Job Portal API running at http://localhost:${PORT}`);
  console.log('Frontend + API served from same server');
  console.log('Database: jobportal.db (SQLite)');
});

// Close DB on exit
process.on('SIGINT', () => {
  db.close();
  process.exit(0);
});
