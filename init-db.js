const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'jobportal.db');
const schemaPath = path.join(__dirname, 'schema.sql');

// Read schema SQL
const bcrypt = require('bcryptjs');
const schemaSql = fs.readFileSync(schemaPath, 'utf8', 'utf8');

// Connect to DB
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
  if (err) {
    console.error('Error opening DB:', err.message);
    return;
  }
  console.log('Connected to jobportal.db');
});

// Execute schema
db.exec(schemaSql, function(err) {
  if (err) {
    console.error('Error executing schema:', err.message);
  } else {
    console.log('✅ Schema executed successfully');
  }
  
  // Verify data
  db.all('SELECT COUNT(*) as count FROM companies', [], (err, rows) => {
    if (!err) console.log(`Companies inserted: ${rows[0].count}`);
  });
  
  db.all('SELECT COUNT(*) as count FROM jobs', [], (err, rows) => {
    if (!err) console.log(`Jobs inserted: ${rows[0].count}`);
  });
  
// Add admin user if not exists
  db.get("SELECT id FROM users WHERE email = 'admin@jobportal.com'", (err, row) => {
    if (!row) {
      bcrypt.hash('admin123', 10, (err, hash) => {
        if (!err) {
          db.run(
            "INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES (?, ?, 'Admin', 'User', 'admin')", 
            ['admin@jobportal.com', hash], 
            (err) => {
              if (err) console.error('Admin insert error:', err);
              else console.log('✅ Admin user created');
            }
          );
        }
      });
    } else {
      console.log('✅ Admin user already exists');
    }
  });

// Close
  db.close((err) => {
    if (err) console.error(err.message);
    console.log('DB closed');
  });
});
