<<<<<<< HEAD
# Job Portal Management System

A modern, responsive job portal website built with HTML, CSS, and JavaScript.

## Features
- **Homepage** with hero section and featured jobs
- **Job listings** with advanced search and filters (location, type, salary)
- **Job details** page with full description and requirements
- **Companies** page showcasing top employers
- **User authentication** (login/register - demo functionality)
- **Fully responsive** design for mobile and desktop
- **Interactive** search, filters, and animations
- **Modern UI** with gradients, shadows, and smooth transitions

## Demo Data
- 6 sample jobs across different categories
- 6 featured companies
- LocalStorage-based authentication (demo only)

## How to Run
1. Open `index.html` in any modern web browser
2. No server or build tools required - pure static site
3. Try searching jobs, filtering, viewing details
4. Test login/register (demo - uses localStorage)

## Pages
- `index.html` - Homepage
- `jobs.html` - Job listings
- `job-detail.html?id=X` - Job detail (X = job ID 1-6)
- `companies.html` - Companies
- `login.html` / `register.html` - Authentication

## Customization
- Replace placeholder logos with real company images
- Add more jobs/companies in `script.js`
- Connect to real backend API
- Add more filters and features

## Tech Stack
- HTML5 Semantic
- CSS3 Grid/Flexbox/Animations
- Vanilla JavaScript ES6+
- Font Awesome icons
- Responsive design (mobile-first)

---

## Backend + Database (New!)

### SQL Database (SQLite)
- **schema.sql** - Complete schema + sample data
- Tables: `companies`, `jobs`, `users`
- Run: `npm run init-db` or server auto-handles

### Backend API
- **server.js** - Express API on port 3000
- Endpoints: `/api/jobs`, `/api/companies`, `/api/register`, `/api/login`
- Serves frontend static files
- bcrypt for password hashing

### Setup Backend
```
npm install
npm run init-db
node server.js
```
Visit `http://localhost:3000`

Frontend auto-detects API (fallback to static data).

**Note:** sqlite3 CLI optional - server creates DB on first run.

Built by BLACKBOXAI 🚀
=======
# full-stack-10211CS224--VTU26669
>>>>>>> b1945e99235cdab3538cd6eb6b5127d7544bcaa7
