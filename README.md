<<<<<<< HEAD
# Premium Vanilla JS CMS Blog Platform

A complete, responsive, and fully functional **frontend-only Content Management System (CMS) and Blog Platform** built utilizing modern HTML5, CSS custom properties, and modular ES6 JavaScript.

By integrating a decoupled Repository Pattern (`storage.js`) and an Asynchronous Mock API Layer (`api.js`), the application simulates robust backend database behaviors with `localStorage` persistence, permitting full CRUD operations.

---

## 🚀 Key Features

1. **Repository & Service Pattern:** Abstracted storage logic makes migrating to a real REST API endpoint simple without altering presentation scripts.
2. **Relational Table Architecture:** Connects posts to a distinct `categories` table via numerical `categoryId` tags.
3. **Role-Based UI Guards (Admin vs. Author):** 
   - **Admins** have unrestricted access to all metrics, user registries, global preferences, and comment moderation boards.
   - **Authors** see a simplified workspace displaying only their analytics, their written articles, and autosave recovery triggers.
4. **Interactive Toast Notifications:** Custom animated banners replacing boring system alert popups.
5. **Image Load Fallback:** Swaps broken image URLs with CSS gradient icons to maintain interface visual styling.
6. **30-Second Draft Autosave:** Automatically backs up active compositions to storage slots, presenting a restore overlay upon recovery.
7. **Reading Progress Bar:** Visual top-docked indicator matching layout scroll heights.
8. **Bookmarks Drawer:** Quick-access slide-out list displaying bookmarked stories.
9. **Dashboard Graphs:** Responsive data charts calculated dynamically using **Chart.js** via CDN.
10. **Dark/Light Mode:** Custom data-theme toggler persisting options in browser records.

---

## 📂 Directory Layout

```
client/
├── public/                # Public facing HTML templates
│   ├── index.html         # Main blog list & filters grid
│   ├── post.html          # Individual post content reader
│   ├── login.html         # Glassmorphic auth entry form
│   ├── register.html      # Glassmorphic account creation form
│   ├── about.html         # Platform vision and leadership team
│   └── contact.html       # Message delivery forms
│
├── admin/                 # Workspace panels (Protected paths)
│   ├── dashboard.html     # Charts, statistics, and history tickers
│   ├── posts.html         # Database table for managing articles
│   ├── editor.html        # Write & edit posts with split-screen preview
│   ├── comments.html      # Moderation desk for spam filters
│   ├── users.html         # Roster logs for role assignment
│   ├── settings.html      # Site titles and category additions
│   └── profile.html       # Personal author configuration page
│
├── css/                   # Stylesheets system
│   ├── style.css          # Design system variables, navbars, and toast animations
│   ├── auth.css           # Glassmorphism panels
│   ├── admin.css          # Sidebars, tables, stats cards, and badge statuses
│   └── editor.css         # Textareas, panels, and image uploader previews
│
└── js/                    # Modular JavaScript layers (ES6 Modules)
    ├── storage.js         # LocalStorage database setup and seeds
    ├── api.js             # Mock network facade returning native Promises
    ├── blog.js            # Home rendering, drawer transitions, and progress bars
    ├── auth.js            # Route guarding algorithms and logins
    ├── dashboard.js       # Dynamic stats mapping and analytics plotting
    ├── posts.js           # CRUD functions for post databases
    ├── comments.js        # Approvals and deletions moderation
    ├── users.js           # Role adjustment interfaces
    └── editor.js          # Autosave routines and draft restoration
=======
# Premium MERN Stack Content Management System & Blog Platform

A modern, full-stack **MERN** (MongoDB, Express.js, React 18, Node.js) Content Management System (CMS) & Blog Platform designed with glassmorphism UI aesthetics, role-based authorization, rich article editor with live split-preview, interactive Chart.js analytics dashboard, comments moderation, bookmarking, and dark/light theme toggle.

---

## 🌟 Key Features

### 🖥️ Public Reading Experience
- **Hero & Featured Carousel**: Dynamic hero section showcasing top featured articles.
- **Category Filtering & Live Search**: Instant multi-tag filter and query search across all published articles.
- **Article Reader View**: Reading progress bar, estimated reading time, author bio, social sharing, and interactive comment section.
- **Bookmarks Drawer**: Saved articles drawer persisted across sessions.
- **Theme Switching**: Smooth dark/light mode toggle with persistent preferences.

### 🛡️ Admin & Author Workspace
- **Analytics Dashboard**: Interactive Chart.js graphs displaying total views, published vs. draft posts, comment metrics, and top posts.
- **Rich Editor with Live Split-Preview**: Real-time markdown/HTML split editor with auto-save draft functionality (every 30 seconds).
- **Post Management**: Filterable grid view to publish, edit, or delete posts.
- **Comment Moderation**: Admin workflow to approve, reject, or purge reader comments.
- **User & Role Administration**: Manage system users and promote roles (`admin`, `author`, `subscriber`).
- **Site Configuration**: Control site settings, posts per page, and registration/comment toggles.
- **Profile & Password Management**: Manage personal bio, avatar, website, and security settings.

---

## 📁 Project Structure

```
blog/
├── package.json               # Root scripts (concurrently runner for client & server)
├── README.md                  # Comprehensive documentation
├── server/                    # Node.js + Express REST API Backend
│   ├── config/
│   │   └── db.js              # MongoDB Mongoose connection handler
│   ├── controllers/           # API Business logic controllers
│   │   ├── authController.js
│   │   ├── postController.js
│   │   ├── categoryController.js
│   │   ├── commentController.js
│   │   ├── userController.js
│   │   ├── statsController.js
│   │   └── settingsController.js
│   ├── middleware/
│   │   └── auth.js            # JWT verification & RBAC authorization
│   ├── models/                # Mongoose Schema definitions
│   │   ├── User.js
│   │   ├── Post.js
│   │   ├── Category.js
│   │   ├── Comment.js
│   │   └── Settings.js
│   ├── routes/                # Express Routers
│   ├── seed.js                # Database seeder with sample posts & accounts
│   └── server.js              # Express app initialization
└── client/                    # React 18 + Vite Frontend Application
    ├── index.html             # Vite entry HTML
    ├── vite.config.js         # Vite configuration with /api proxy
    └── src/
        ├── App.jsx            # React Router v6 navigation & protected routes
        ├── main.jsx           # React DOM root render
        ├── components/        # Reusable UI components (Navbar, Footer, Sidebar, Toast)
        ├── context/           # React Context (AuthContext, ThemeContext)
        ├── pages/             # Public & Admin pages
        ├── services/          # Axios API abstraction service
        └── styles/            # CSS Design System (index.css, admin.css, auth.css)
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
```

---

<<<<<<< HEAD
## ⚙️ Running Locally

This project uses modular ES6 JavaScript, which requires hosting on a local server to resolve module files correctly (bypassing browser CORS restrictions on `file://` protocols).

### Quick Start
1. Ensure you have **Node.js** installed.
2. In the root directory, install and boot the server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to:
   `http://localhost:3000/` (or `http://localhost:3000/public/index.html`).

---

## 🔑 Mock Credentials

The application seeds these default accounts on first run:

| Username | Email | Password | Role | Access Level |
| :--- | :--- | :--- | :--- | :--- |
| **admin** | `admin@cms.com` | `admin123` | **Admin** | Unrestricted access to comments, settings, and users |
| **jane_author** | `author@cms.com` | `author123` | **Author** | Access to write posts, autosaves, and personal dashboard |
| **john_doe** | `user@cms.com` | `user123` | **Subscriber** | Public portal access, comment posting, and bookmarks |
=======
## 🔑 Default Seed Accounts

When running `npm run seed` (or booting the server for the first time), the database seeds the following test accounts:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `admin123` | Full control over posts, comments, users, and settings |
| **Author** | `author@example.com` | `author123` | Can write, edit, and publish own articles |
| **Subscriber**| `user@example.com` | `user123` | Can read, bookmark, and leave comments |

---

## 🛠️ Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB server or MongoDB Atlas connection URI (optional; in-memory fallback enabled if offline).

### 1. Install Dependencies
Install dependencies for both root/backend and frontend:
```bash
npm install
cd client && npm install && cd ..
```

### 2. Seed Sample Data (Optional but Recommended)
Populate default categories, admin/author accounts, and sample articles:
```bash
npm run seed
```

### 3. Run Development Server
Run backend API (`localhost:5000`) and React frontend (`localhost:3000`) simultaneously:
```bash
npm run dev
```

Open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Authenticate user & receive JWT token
- `GET /api/auth/me` - Fetch authenticated user details

### Posts
- `GET /api/posts` - List published/draft posts (query params: `status`, `categoryId`, `search`)
- `GET /api/posts/:slugOrId` - Fetch single post details & increment view count
- `POST /api/posts` - Create post (*Author/Admin*)
- `PUT /api/posts/:id` - Update post (*Author/Admin*)
- `DELETE /api/posts/:id` - Delete post (*Author/Admin*)

### Categories
- `GET /api/categories` - List categories with article counts
- `POST /api/categories` - Create new category (*Author/Admin*)
- `DELETE /api/categories/:id` - Remove category (*Admin*)

### Comments
- `GET /api/comments` - List comments (*Admin*)
- `POST /api/comments` - Post comment on article
- `PUT /api/comments/:id/status` - Moderate comment status (`approved`, `rejected`) (*Admin*)
- `DELETE /api/comments/:id` - Delete comment (*Admin*)

### Users & Settings
- `GET /api/users` - List all registered users (*Admin*)
- `PUT /api/users/:id/role` - Update user access role (*Admin*)
- `PUT /api/users/profile` - Update profile info
- `PUT /api/users/password` - Change account password
- `GET /api/stats` - Fetch analytics stats for Dashboard (*Admin/Author*)
- `GET /api/settings` - Fetch site settings
- `PUT /api/settings` - Update site configuration (*Admin*)

---
## 🛡️ License

MIT License. Built for submission & production readiness.
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
