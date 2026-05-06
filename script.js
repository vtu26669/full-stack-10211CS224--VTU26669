// Shared data and functions
let jobs = []; // Will load from API
let companies = [];
let applications = [];
let filteredJobs = [];
let userToken = localStorage.getItem('jobportal_token') || null;
let userRole = localStorage.getItem('jobportal_role') || null;
let userId = localStorage.getItem('jobportal_user_id') || null;

function isAdmin() {
    return userRole === 'admin';
}

function loginUser(token, role, id) {
    localStorage.setItem('jobportal_token', token);
    localStorage.setItem('jobportal_role', role || 'seeker');
    localStorage.setItem('jobportal_user_id', id);
    userToken = token;
    userRole = role || 'seeker';
    userId = id;
    updateNavbar();
}

function logoutUser() {
    localStorage.removeItem('jobportal_token');
    localStorage.removeItem('jobportal_role');
    localStorage.removeItem('jobportal_user_id');
    userToken = null;
    userRole = null;
    userId = null;
    updateNavbar();
    window.location.href = 'index.html';
}

function updateNavbar() {
    const adminLink = document.getElementById('adminLink');
    const loginLi = document.getElementById('loginLi');
    const registerLi = document.getElementById('registerLi');
    const logoutLi = document.getElementById('logoutLi');
    
    if (adminLink) adminLink.style.display = isAdmin() ? 'list-item' : 'none';
    if (loginLi) loginLi.style.display = userToken ? 'none' : 'list-item';
    if (registerLi) registerLi.style.display = userToken ? 'none' : 'list-item';
    if (logoutLi) logoutLi.style.display = userToken ? 'list-item' : 'none';
}

// API fetch helpers
async function apiGet(endpoint) {
    try {
        const res = await fetch(`/api${endpoint}`);
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (err) {
        console.warn('API failed, using static:', err);
        return null;
    }
}

async function apiPost(endpoint, data) {
    const res = await fetch(`/api${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return await res.json();
}

async function apiPut(endpoint, data) {
    const res = await fetch(`/api${endpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return await res.json();
}

// Load data
async function loadJobs() {
    const apiJobs = await apiGet('/jobs');
    jobs = apiJobs || [
        // static fallback (truncated for brevity)
        {id:1,title:"Senior Full Stack Developer",company:"TechCorp",location:"New York",type:"Full-time",salary:"$120k - $160k",companyLogo:"https://via.placeholder.com/60x60/2563eb/ffffff?text=TC",requirements:["5+ years experience","React, Node.js","AWS knowledge"]},
        {id:2,title:"Product Designer",company:"DesignHub",location:"Remote",type:"Contract",salary:"$80k - $110k",companyLogo:"https://via.placeholder.com/60x60/7c3aed/ffffff?text=DH",requirements:["Figma, Adobe XD","3+ years experience","Portfolio required"]},
        {id:3,title:"DevOps Engineer",company:"CloudScale",location:"London",type:"Full-time",salary:"$110k - $150k",companyLogo:"https://via.placeholder.com/60x60/059669/ffffff?text=CS",requirements:["AWS/GCP","Docker, Kubernetes","Terraform"]},
        {id:4,title:"Data Scientist",company:"DataWorks",location:"Remote",type:"Full-time",salary:"$130k - $180k",companyLogo:"https://via.placeholder.com/60x60/f59e0b/ffffff?text=DW",requirements:["Python, TensorFlow","PhD preferred","SQL expert"]},
        {id:5,title:"Frontend Developer",company:"WebInnovate",location:"New York",type:"Full-time",salary:"$90k - $130k",companyLogo:"https://via.placeholder.com/60x60/10b981/ffffff?text=WI",requirements:["React/Vue","TypeScript","Performance optimization"]},
        {id:6,title:"Backend Engineer",company:"API Masters",location:"London",type:"Contract",salary:"$100k - $140k",companyLogo:"https://via.placeholder.com/60x60/ef4444/ffffff?text=AM",requirements:["Node.js/Go","Microservices","Database design"]}
    ];
    filteredJobs = [...jobs];
    if (document.getElementById('featuredJobsList')) displayFeaturedJobs();
    if (document.getElementById('jobsList')) displayAllJobs();
}

async function loadCompanies() {
    companies = await apiGet('/companies') || [];
}

async function loadApplications() {
    if (!isAdmin()) return;
    applications = await apiGet('/applications') || [];
    const userStats = await apiGet('/users-stats') || { total_users: 0 };
    
    displayApplications();
    
    // Update user stats (if dashboard present)
    const totalUsersEl = document.getElementById('totalUsers');
    if (totalUsersEl) totalUsersEl.textContent = userStats.total_users;
}

// Static jobs fallback truncated above...

// Existing functions: searchJobs, displayFeaturedJobs, createJobCard, viewJobDetail, displayAllJobs, filterJobs, clearFilters (unchanged, use jobs/filteredJobs)

// DOM elements
let searchInput, locationFilter, featuredJobsList;

// Navbar mobile toggle (shared)
document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
    
    searchInput = document.getElementById('searchInput');
    locationFilter = document.getElementById('locationFilter');
    featuredJobsList = document.getElementById('featuredJobsList');
    
    loadJobs();
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Search listeners
    if (searchInput) searchInput.addEventListener('keypress', function(e) { if (e.key === 'Enter') searchJobs(); });
    if (locationFilter) locationFilter.addEventListener('change', searchJobs);
    
    // Jobs page listeners
    const jobsSearch = document.getElementById('jobsSearch');
    if (jobsSearch) jobsSearch.addEventListener('keypress', function(e) { if (e.key === 'Enter') filterJobs(); });
    document.querySelectorAll('#jobTypeFilter, #locationFilterJobs, #salaryFilter').forEach(el => {
        if (el) el.addEventListener('change', filterJobs);
    });
});

// Admin functions
function displayApplications() {
    const tableBody = document.getElementById('applicationsTable');
    if (!tableBody) return;
    
    tableBody.innerHTML = applications.map(app => `
        <tr>
            <td>${app.applicant_name}</td>
            <td>${app.applicant_email}</td>
            <td>${app.job_title}</td>
            <td>${app.company_name}</td>
            <td><span class="status status-${app.status}">${app.status}</span></td>
            <td>${new Date(app.applied_date).toLocaleDateString()}</td>
            <td>${app.resume ? 'Yes' : 'No'}</td>
            <td>
                <button onclick="updateStatus(${app.id}, 'reviewed')" class="btn-small btn-secondary">Review</button>
                <button onclick="updateStatus(${app.id}, 'rejected')" class="btn-small btn-danger">Reject</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="8">No applications</td></tr>';
}

async function updateStatus(appId, status) {
    try {
        const result = await apiPut(`/applications/${appId}`, { status });
        alert(result.message);
        // Reload applications
        await loadApplications();
    } catch (err) {
        alert('Update failed: ' + err.message);
    }
}

// Search/filter jobs (existing logic unchanged)
function searchJobs() {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const location = locationFilter ? locationFilter.value.toLowerCase() : '';
    
    filteredJobs = jobs.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(location)
    );
    
    displayFeaturedJobs();
}

function displayFeaturedJobs() {
    if (!featuredJobsList) return;
    featuredJobsList.innerHTML = '';
    const featured = filteredJobs.slice(0, 3);
    featured.forEach(job => {
        const jobCard = createJobCard(job);
        featuredJobsList.appendChild(jobCard);
    });
}

function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.onclick = () => viewJobDetail(job.id);
    
    card.innerHTML = `
        <div style="display: flex; align-items: center; margin-bottom: 20px;">
            <img src="${job.companyLogo}" alt="${job.company}" style="width: 60px; height: 60px; border-radius: 15px; margin-right: 15px;">
            <div>
                <div class="job-title">${job.title}</div>
                <div class="job-name">${job.company}</div>
            </div>
        </div>
        <div class="job-details">
            <div class="job-location"><i class="fas fa-map-marker-alt"></i> ${job.location}</div>
            <div class="job-type"><i class="fas fa-clock"></i> ${job.type}</div>
            <div class="job-salary"><i class="fas fa-dollar-sign"></i> ${job.salary}</div>
        </div>
        <button class="apply-btn">View Details</button>
    `;
    
    return card;
}

function viewJobDetail(jobId) {
    window.location.href = `job-detail.html?id=${jobId}`;
}

function displayAllJobs() {
    const jobsList = document.getElementById('jobsList');
    const jobsCount = document.getElementById('jobsCount');
    const noJobs = document.getElementById('noJobs');
    
    if (filteredJobs.length === 0) {
        if (jobsList) jobsList.style.display = 'none';
        if (noJobs) noJobs.style.display = 'block';
        if (jobsCount) jobsCount.textContent = '0 jobs found';
        return;
    }
    
    if (jobsList) jobsList.style.display = 'grid';
    if (noJobs) noJobs.style.display = 'none';
    if (jobsCount) jobsCount.textContent = `${filteredJobs.length} jobs found`;
    
    if (jobsList) {
        jobsList.innerHTML = '';
        filteredJobs.forEach(job => {
            const jobCard = createJobCard(job);
            jobsList.appendChild(jobCard);
        });
    }
}

function filterJobs() {
    const query = document.getElementById('jobsSearch')?.value.toLowerCase() || '';
    const type = document.getElementById('jobTypeFilter')?.value.toLowerCase() || '';
    const location = document.getElementById('locationFilterJobs')?.value.toLowerCase() || '';
    const salary = document.getElementById('salaryFilter')?.value || '';
    
    filteredJobs = jobs.filter(job => 
        (job.title.toLowerCase().includes(query) || 
         job.company.toLowerCase().includes(query)) &&
        (!type || job.type.toLowerCase().includes(type)) &&
        (!location || job.location.toLowerCase().includes(location)) &&
        (!salary || (job.salary.match(/\\d+/) && parseInt(job.salary.match(/\\d+/)[0]) >= parseInt(salary)))
    );
    
    displayAllJobs();
}

function clearFilters() {
    const elems = ['jobsSearch', 'jobTypeFilter', 'locationFilterJobs', 'salaryFilter'];
    elems.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    filteredJobs = [...jobs];
    displayAllJobs();
}

