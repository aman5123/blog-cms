<<<<<<< HEAD
import React, { useState } from 'react';
=======
import React from 'react';
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ToastContainer';
<<<<<<< HEAD
import AISidebar from './components/AISidebar';
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581

// Public pages
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Contact from './pages/Contact';
import Categories from './pages/Categories';
import ExploreFeed from './pages/ExploreFeed';

// Admin pages
import Dashboard from './pages/admin/Dashboard';
import ManagePosts from './pages/admin/ManagePosts';
import Editor from './pages/admin/Editor';
import ManageComments from './pages/admin/ManageComments';
import ManageUsers from './pages/admin/ManageUsers';
import Settings from './pages/admin/Settings';
import Profile from './pages/admin/Profile';

// Route guards
function PrivateRoute({ children, adminOnly = false }) {
  const { currentUser, loading } = useAuth();
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--background)' }}>
        <div style={{ textAlign: 'center' }}>
          <i className="fas fa-feather-alt" style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '16px', display: 'block', animation: 'pulse 1.5s infinite' }}></i>
          <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
        </div>
      </div>
    );
  }
  if (!currentUser) return <Navigate to="/login" replace />;
  if (adminOnly && !['admin', 'author'].includes(currentUser.role)) return <Navigate to="/" replace />;
  return children;
}

function PublicOnlyRoute({ children }) {
  const { currentUser, loading } = useAuth();
  if (loading) return null;
  if (currentUser) return <Navigate to="/admin" replace />;
  return children;
}

export default function App() {
<<<<<<< HEAD
  const [aiOpen, setAiOpen] = useState(false);

=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/post/:slug" element={<PostDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/feed" element={<ExploreFeed />} />

            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<PrivateRoute adminOnly={true}><Dashboard /></PrivateRoute>} />
            <Route path="/admin/posts" element={<PrivateRoute adminOnly={true}><ManagePosts /></PrivateRoute>} />
            <Route path="/admin/editor" element={<PrivateRoute adminOnly={true}><Editor /></PrivateRoute>} />
            <Route path="/admin/comments" element={<PrivateRoute adminOnly={true}><ManageComments /></PrivateRoute>} />
            <Route path="/admin/users" element={<PrivateRoute adminOnly={true}><ManageUsers /></PrivateRoute>} />
            <Route path="/admin/settings" element={<PrivateRoute adminOnly={true}><Settings /></PrivateRoute>} />
            <Route path="/admin/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
<<<<<<< HEAD

          {/* Global AI Sidebar Toggle (available on all pages) */}
          <button
            onClick={() => setAiOpen(true)}
            title="AI Writing Assistant (Ctrl+Shift+A)"
            style={{
              position: 'fixed', right: 0, top: '50%', transform: 'translateY(-50%)',
              zIndex: 1000,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white', border: 'none',
              borderRadius: '12px 0 0 12px',
              padding: '14px 10px', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              fontSize: 11, fontWeight: 600, letterSpacing: '0.5px',
              boxShadow: '-4px 0 20px rgba(99,102,241,0.4)',
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
            }}
          >
            <span style={{ fontSize: 18, writingMode: 'horizontal-tb' }}>✦</span>
            AI
          </button>

          <AISidebar
            isOpen={aiOpen}
            onClose={() => setAiOpen(false)}
          />
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
        </ToastProvider>
      </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
