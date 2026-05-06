#!/bin/bash
# Job Portal - Quick Reference & Cheat Sheet

## 🚀 Quick Start

# 1. Start the server
npm start
# Server runs at http://localhost:3000

# 2. In browser, go to:
http://localhost:3000

## 👤 Test Accounts

### Admin Account:
- Email: admin@jobportal.com
- Password: admin123
- Access: http://localhost:3000/admin.html

### Create User Account:
- Go to: http://localhost:3000/register.html
- Fill in: First name, Last name, Email, Password
- Login at: http://localhost:3000/login.html
- Auto-redirect to: http://localhost:3000/user-portal.html

---

## 🔄 Complete User Flow (Test Steps)

### Step 1: Admin Posts Job
```
1. Go to http://localhost:3000/admin.html
2. Login: admin@jobportal.com / admin123
3. Click "Post New Job" button
4. Fill form:
   - Title: Senior React Developer
   - Company: TechCorp
   - Location: New York
   - Type: Full-time
   - Salary: $120k - $160k
   - Description: Build scalable web apps
   - Requirements: React, Node.js, AWS
5. Click "Post Job"
6. See toast: "Job posted successfully! 🎉"
```

### Step 2: User Registers & Applies
```
1. Go to http://localhost:3000/register.html
2. Register:
   - First Name: John
   - Last Name: Doe
   - Email: john@test.com
   - Password: test123
3. Click "Create Account"
4. Go to http://localhost:3000/login.html
5. Login: john@test.com / test123
6. Auto-redirect to user-portal.html
7. Click "Browse Jobs" tab
8. Find "Senior React Developer" job
9. Click "Apply Now"
10. Paste resume:
    "John Doe - Senior Developer
     5+ years React experience
     Skills: React, Node.js, AWS, Docker"
11. Click "Submit Application"
12. See toast: "Application submitted successfully!"
```

### Step 3: Admin Reviews Application
```
1. Go back to http://localhost:3000/admin.html (or refresh)
2. See statistics updated:
   - Total Applications: 1
   - Pending Applications: 1
3. Scroll to Applications Table
4. See John Doe's application
5. Click "Review" button
6. Modal opens showing resume
7. Click "Shortlist" button
8. See toast: "Application marked as shortlisted! ✓"
9. Table status changes to green "⭐ Shortlisted"
```

### Step 4: User Sees Status Update
```
1. Go back to user-portal.html (or refresh)
2. Click "My Applications" tab
3. See application status changed to "⭐ Shortlisted"
4. Status badge is now green instead of yellow
```

---

## 📁 File Structure

```
Job Portal Management System/
├── server.js              ← Express backend
├── jobportal.db          ← SQLite database
├── schema.sql            ← Database schema
├── package.json
├── index.html            ← Home page
├── login.html            ← Login page
├── register.html         ← Registration page
├── admin.html            ← Admin dashboard ⭐ ENHANCED
├── user-portal.html      ← User portal ⭐ NEW
├── jobs.html             ← Jobs listing
├── job-detail.html       ← Job details
├── companies.html        ← Companies page
├── script.js             ← Shared JavaScript ⭐ UPDATED
├── styles.css            ← Global styles
├── README.md
├── TODO.md               ← Updated with completion status
├── COMPLETE-SUMMARY.md   ← Full implementation details ⭐ NEW
├── IMPLEMENTATION-GUIDE.md ← Testing guide ⭐ NEW
├── WORKFLOW-DIAGRAM.md   ← Visual workflows ⭐ NEW
└── assets/               ← Images and resources
```

---

## 🔌 API Endpoints

### Jobs (Public)
```
GET  /api/jobs           → List all jobs
GET  /api/jobs/:id       → Get job details
```

### Jobs (Admin)
```
POST /api/jobs           → Create new job
```

### Applications (User)
```
POST /api/applications                 → Apply for job
GET  /api/users/:id/applications       → User's applications
```

### Applications (Admin)
```
GET  /api/applications                 → List all applications
PUT  /api/applications/:id             → Update status
```

### Auth
```
POST /api/login          → Login user
POST /api/register       → Register user
```

### Other
```
GET  /api/companies      → List companies
GET  /api/users-stats    → Admin statistics
```

---

## 🎨 UI Components

### Admin Dashboard
- 📊 Statistics cards (4 cards with gradients)
- 📝 "Post New Job" button → Modal form
- 📋 Applications table with status badges
- 🔍 "Review" button → Review modal with resume
- ⭐ Status action buttons (Reviewed/Shortlist/Reject)

### User Portal
- 🗂️ Tabs: "Browse Jobs" | "My Applications"
- 🏢 Job cards in responsive grid
- 📋 Application list with status tracking
- 📝 Apply modal (resume + cover letter)
- 🟡 Status badges (color-coded)

---

## 🔐 Authentication Flow

```
User Action          Storage                  Behavior
─────────────────────────────────────────────────────
Login click          localStorage:
                     - token
                     - role              
                     - user_id           → Redirect based on role
                                          (admin → admin.html)
                                          (user → user-portal.html)

Already logged in    Check localStorage  → Show navbar:
                                          - Logout link (if logged in)
                                          - My Portal link (if user)
                                          - Dashboard link (if admin)

Logout click         Clear localStorage  → Redirect to index.html
```

---

## 📊 Status Lifecycle

```
PENDING (Yellow 🟡)
  ↓
  Admin reviews...
  ↓
REVIEWED (Blue 🔵)
  ↓
Admin decides...
  ├─→ SHORTLISTED (Green 🟢) ✓
  └─→ REJECTED (Red 🔴) ✗
```

---

## 🛠️ Common Commands

```bash
# Start server
npm start

# Initialize database (if needed)
npm run init-db

# Stop server
Ctrl + C

# Kill stuck node process (Windows)
taskkill /f /im node.exe

# Kill stuck node process (Mac/Linux)
pkill -f node
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 already in use | Kill node: `taskkill /f /im node.exe` |
| "Admin Access Required" | Login with admin credentials first |
| Application not showing | Refresh page or check user_id in localStorage |
| Status not updating | Click Refresh button on dashboard |
| Database error | Run `npm run init-db` to reinitialize |
| Styles not loading | Clear browser cache (Ctrl+Shift+Delete) |
| Images not showing | Check internet (placeholder images need connection) |

---

## 🎯 Key Features Implemented

✅ User Portal
- Browse jobs
- Apply for jobs
- Track application status
- See status updates in real-time

✅ Admin Dashboard
- Post new jobs
- Manage applications
- Review applicant resumes
- Update application status
- View statistics

✅ Authentication
- Login/Register
- Role-based access
- Session management
- Secure password hashing

✅ Database
- SQLite with 4 tables
- Job management
- Application tracking
- User management
- Company database

✅ User Experience
- Beautiful UI with gradients
- Smooth modals and animations
- Toast notifications
- Mobile responsive design
- Intuitive navigation

---

## 📞 Support Information

### For Database Issues:
- Database file: `jobportal.db`
- Schema file: `schema.sql`
- To reset: Delete jobportal.db and run `npm run init-db`

### For API Issues:
- Server logs show errors
- Check browser console (F12)
- Check network tab (F12 → Network)

### For UI Issues:
- Clear cache: Ctrl+Shift+Delete
- Reload page: Ctrl+R (or Cmd+R)
- Open DevTools: F12

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Original project info |
| TODO.md | Project status & checklist |
| COMPLETE-SUMMARY.md | Full implementation details |
| IMPLEMENTATION-GUIDE.md | Step-by-step testing guide |
| WORKFLOW-DIAGRAM.md | Visual architecture & flows |

---

**Ready to test? Follow the "Complete User Flow" section above!** 🚀

Last Updated: May 6, 2026
Status: ✅ COMPLETE & TESTED
