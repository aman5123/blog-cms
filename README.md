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
```

---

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
