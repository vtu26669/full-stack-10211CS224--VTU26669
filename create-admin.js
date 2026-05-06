const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, 'jobportal.db');

// Hash password
async function createAdmin() {
  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);
  
  const db = new sqlite3.Database(dbPath);
  
  db.run(
    `INSERT OR IGNORE INTO users (email, password_hash, first_name, last_name, role) 
     VALUES ('admin@jobportal.com', ?, 'Admin', 'User', 'admin')`,
    [hash],
    function(err) {
      if (err) {
        console.error('Error:', err.message);
      } else {
        console.log(`Admin user ${this.changes > 0 ? 'created' : 'already exists'} (ID: ${this.lastID || 'N/A'})`);
        console.log('Login: admin@jobportal.com / admin123');
      }
      db.close();
    }
  );
}

createAdmin();

