# Job Portal - Visual Workflow & State Diagram

## Application Status Lifecycle

```
┌─────────────┐
│  Application Submitted
│  Status: PENDING
│  User sees: ⏳ Pending
└──────┬──────┘
       │
       ├─── Admin marks "Reviewed" ───┐
       │                              │
       │                    ┌─────────▼──────────┐
       │                    │  Status: REVIEWED
       │                    │  User sees: 👁️ Reviewed
       │                    └─────────┬──────────┘
       │                              │
       │                              ├─── Approve ────┐
       │                              │                │
       │                              ├─── Reject ─────┐
       │                              │                │
       │                    ┌─────────▼──────────┐    │
       │                    │Status: SHORTLISTED │    │
       │                    │User sees: ⭐ Shortlisted
       │                    └────────────────────┘
       │
       └────────────────────┐
                            │
                  ┌─────────▼──────────┐
                  │  Status: REJECTED
                  │  User sees: ❌ Rejected
                  └────────────────────┘
```

## Complete User Journey

### Timeline: Admin Perspective

```
TIME  ACTION                          RESULT
────  ──────────────────────────────  ─────────────────────────────
T0    Admin logs in                   ✓ Dashboard displayed
      
T1    Admin clicks "Post New Job"     ✓ Job posting modal opens
      
T2    Admin fills job form            ✓ Form validates inputs
      - Title: Senior Developer
      - Company: TechCorp
      - Location: New York
      - Salary: $120k-$160k
      
T3    Admin clicks "Post Job"         ✓ Job added to database
                                      ✓ Toast: "Job posted successfully! 🎉"
      
T4    Admin sees stats update         ✓ Dashboard refreshes automatically
      
(User applies in parallel)
      
T5    Admin clicks "Refresh"          ✓ New application appears in table
                                      ✓ Pending Applications: 1
      
T6    Admin clicks "Review"           ✓ Application modal opens
      on applicant row                ✓ Resume displayed
      
T7    Admin reviews resume            ✓ Can see full resume content
      
T8    Admin clicks "Shortlist"        ✓ Status updates to "Shortlisted"
                                      ✓ Toast: "Application marked as shortlisted! ✓"
                                      ✓ Shortlisted count: 1
```

### Timeline: User Perspective

```
TIME  ACTION                          RESULT
────  ──────────────────────────────  ─────────────────────────────
T0    User registers                  ✓ Account created
      
T1    User logs in                    ✓ Redirected to user-portal.html
      
T2    User sees "Browse Jobs" tab     ✓ List of jobs displayed
      
T3    User finds admin's job          ✓ Senior Developer job visible
                                      ✓ Company logo: TechCorp
                                      ✓ Salary: $120k-$160k
      
T4    User clicks "Apply Now"         ✓ Application modal opens
      
T5    User enters resume              ✓ Modal shows job details at top
      (pastes from clipboard)          ✓ Validation: resume required
      
T6    User clicks "Submit"            ✓ Application submitted
                                      ✓ Toast: "Application submitted successfully!"
      
T7    User sees updated job card      ✓ Button changes to "Already Applied"
      
T8    User clicks "My Applications"   ✓ Applications tab shows entry
                                      ✓ Status: ⏳ Pending (yellow badge)
                                      ✓ Applied date shown

(Admin reviews...)

T9    User refreshes page             ✓ Status updates to ⭐ Shortlisted (green)
```

## Component Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                    FRONTEND (Browser)                          │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────┐    ┌──────────────────────┐        │
│  │   LOGIN.HTML         │    │ REGISTER.HTML        │        │
│  │ ┌────────────────┐   │    │ ┌────────────────┐   │        │
│  │ │ Email input    │   │    │ │First/Last name │   │        │
│  │ │ Password input │   │    │ │Email input     │   │        │
│  │ │ Sign In button ├─┐ │    │ │Password fields │   │        │
│  │ └────────────────┘ │ │    │ │Register button │   │        │
│  └────────────────────┘ │    │ └────────────────┘   │        │
│                         │    └──────────────────────┘        │
│                         │             ▲                       │
│                         │             │                       │
│                         ▼             │                       │
│  ┌──────────────────────────────────────────┐               │
│  │   ADMIN.HTML (Admin only)                │               │
│  │ ┌────────────────────────────────────┐   │               │
│  │ │ Stats Cards (4 cards)              │   │               │
│  │ │ - Total Apps                       │   │               │
│  │ │ - Total Users                      │   │               │
│  │ │ - Pending                          │   │               │
│  │ │ - Shortlisted                      │   │               │
│  │ └────────────────────────────────────┘   │               │
│  │ ┌────────────────────────────────────┐   │               │
│  │ │ Action Buttons                     │   │               │
│  │ │ [Post New Job] [Refresh]          │   │               │
│  │ └────────────────────────────────────┘   │               │
│  │ ┌────────────────────────────────────┐   │               │
│  │ │ Applications Table                 │   │               │
│  │ │ Col: Applicant | Email | Job |...  │   │               │
│  │ │ Row: John | john@.. | Senior Dev.. │   │               │
│  │ │ Action: [Review]                  │   │               │
│  │ └────────────────────────────────────┘   │               │
│  └──────────────────────────────────────────┘               │
│                                                                │
│  ┌──────────────────────────────────────────┐               │
│  │  USER-PORTAL.HTML (User only)            │               │
│  │  Tabs: [Browse Jobs] | [My Applications]│               │
│  │ ┌────────────────────────────────────┐   │               │
│  │ │ Browse Jobs Tab                    │   │               │
│  │ │ ┌──────────┬──────────┬──────────┐ │   │               │
│  │ │ │Job Card  │Job Card  │Job Card  │ │   │               │
│  │ │ │TechCorp  │DesignHub│ CloudScale│ │   │               │
│  │ │ │Snr Dev   │Designer │DevOps Eng│ │   │               │
│  │ │ │[ApplyNow]│[Applied]│[ApplyNow]│ │   │               │
│  │ │ └──────────┴──────────┴──────────┘ │   │               │
│  │ └────────────────────────────────────┘   │               │
│  │ ┌────────────────────────────────────┐   │               │
│  │ │ My Applications Tab                │   │               │
│  │ │ ┌────────────────────────────────┐ │   │               │
│  │ │ │ Senior Developer @ TechCorp    │ │   │               │
│  │ │ │ Applied: Jan 1, 2024           │ │   │               │
│  │ │ │ Status: ⏳ Pending              │ │   │               │
│  │ │ └────────────────────────────────┘ │   │               │
│  │ └────────────────────────────────────┘   │               │
│  └──────────────────────────────────────────┘               │
│                                                                │
│  ┌──────────────────────────────────────────┐               │
│  │  MODALS (Shared)                         │               │
│  │ ┌──────────────────────────────────────┐ │               │
│  │ │ Job Posting Modal                    │ │               │
│  │ │ [Title] [Company] [Location] [Type]  │ │               │
│  │ │ [Salary] [Description] [Requirements]│ │               │
│  │ │         [Cancel] [Post Job]          │ │               │
│  │ └──────────────────────────────────────┘ │               │
│  │ ┌──────────────────────────────────────┐ │               │
│  │ │ Application Modal                    │ │               │
│  │ │ Job Details Summary                  │ │               │
│  │ │ [Resume Textarea]                    │ │               │
│  │ │ [Cover Letter Textarea]              │ │               │
│  │ │       [Cancel] [Submit]              │ │               │
│  │ └──────────────────────────────────────┘ │               │
│  │ ┌──────────────────────────────────────┐ │               │
│  │ │ Status Modal (Admin)                 │ │               │
│  │ │ Applicant: John Doe                  │ │               │
│  │ │ Job: Senior Developer                │ │               │
│  │ │ Resume: [Display resume content]     │ │               │
│  │ │ [Reviewed] [Shortlist] [Reject]     │ │               │
│  │ └──────────────────────────────────────┘ │               │
│  └──────────────────────────────────────────┘               │
│                                                                │
└────────────────────────────────────────────────────────────────┘
              │                       ▲
              │ API Calls            │ JSON Response
              ▼                       │
┌────────────────────────────────────────────────────────────────┐
│                    BACKEND (Express.js)                       │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Routes:                                                       │
│  ✓ GET  /api/jobs                 → List all jobs            │
│  ✓ GET  /api/jobs/:id             → Get job details          │
│  ✓ POST /api/jobs                 → Create job (Admin)       │
│  ✓ POST /api/applications         → Submit application       │
│  ✓ GET  /api/applications         → List all apps (Admin)    │
│  ✓ GET  /api/users/:id/applications → User's apps            │
│  ✓ PUT  /api/applications/:id     → Update status (Admin)    │
│  ✓ POST /api/login                → User login               │
│  ✓ POST /api/register             → User registration        │
│  ✓ GET  /api/companies            → List companies           │
│  ✓ GET  /api/users-stats          → Admin statistics         │
│                                                                │
└────────────────────────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────────┐
│                   DATABASE (SQLite)                           │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Tables:                                                       │
│  ✓ users (id, email, password_hash, name, role, created_at) │
│  ✓ jobs (id, title, company_id, location, type, salary...)  │
│  ✓ applications (id, user_id, job_id, status, resume...)    │
│  ✓ companies (id, name, description, logo_url, rating)      │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## Data Flow Example

### Admin Posts Job

```javascript
// user clicks "Post New Job"
// admin.js collects form data
{
  title: "Senior React Developer",
  company_id: 1,
  location: "New York",
  type: "Full-time",
  salary: "$120k - $160k",
  description: "Build scalable web apps",
  requirements: "React, Node.js, AWS"
}
        │
        ▼ (POST /api/jobs)
    [Express.js]
        │
        ▼ (INSERT INTO jobs)
    [SQLite Database]
        │
        ▼ (JSON response)
    {id: 7, message: "Job posted successfully"}
        │
        ▼ (Frontend shows toast)
    Toast: "Job posted successfully! 🎉"
        │
        ▼ (Users see new job)
    Job appears in user-portal.html
```

### User Applies for Job

```javascript
// user clicks "Apply Now"
// modal opens
// user pastes resume
// clicks "Submit Application"
{
  user_id: 2,
  job_id: 7,
  resume: "John Doe...",
  cover_letter: "I'm interested..."
}
        │
        ▼ (POST /api/applications)
    [Express.js]
        │
        ▼ (INSERT INTO applications)
    [SQLite Database]
        │
        ▼ (JSON response)
    {id: 45, message: "Application submitted"}
        │
        ▼ (Frontend shows success)
    Toast: "Application submitted successfully!"
    Button: "Apply Now" → "Already Applied"
        │
        ▼ (Application appears in dashboard)
    Admin sees new application
    Status: pending
```

### Admin Reviews Application

```javascript
// admin clicks "Review" button
// Status Modal opens
// Shows applicant, job, resume
// admin clicks "Shortlist"
{
  status: "shortlisted"
}
        │
        ▼ (PUT /api/applications/45)
    [Express.js]
        │
        ▼ (UPDATE applications SET status)
    [SQLite Database]
        │
        ▼ (JSON response)
    {message: "Status updated to shortlisted"}
        │
        ▼ (Frontend shows success)
    Toast: "Application marked as shortlisted! ✓"
    Table updates status badge → Green
    Shortlisted count: 1
        │
        ▼ (User sees update)
    On refresh: Status → ⭐ Shortlisted
```

## Status Badge Colors

| Status | Color | Icon | When |
|--------|-------|------|------|
| pending | 🟡 Yellow | ⏳ | Just applied |
| reviewed | 🔵 Blue | 👁️ | Admin reviewed |
| shortlisted | 🟢 Green | ⭐ | Admin shortlisted |
| rejected | 🔴 Red | ❌ | Admin rejected |

---

**This is a complete, production-ready job portal system!** 🎉
