// ─── App.jsx ──────────────────────────────────────────────────
// Root component: sets up routing, toast notifications, and context.

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { AppProvider } from './context/AppContext';

// Layouts
import Navbar from './components/Navbar';
import DashboardLayout from './components/DashboardLayout';

// Pages
import Landing    from './pages/Landing';
import Listings   from './pages/Listings';
import ItemDetail from './pages/ItemDetail';
import { Login, Signup } from './pages/Auth';
import Dashboard  from './pages/Dashboard';
import AddItem    from './pages/AddItem';
import { Bookings, Profile } from './pages/BookingsProfile';

// Admin Area
import AdminLayout from './components/AdminLayout';
import AdminAuth from './pages/AdminAuth';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        {/* Global toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '14px',
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '14px',
              padding: '12px 16px',
            },
            success: { iconTheme: { primary: '#f97316', secondary: '#fff' } },
          }}
        />

        <Routes>
          {/* ── Public pages (with top Navbar) ── */}
          <Route element={<PublicLayout />}>
            <Route path="/"         element={<Landing />}    />
            <Route path="/login"    element={<Login />}      />
            <Route path="/signup"   element={<Signup />}     />
            <Route path="/listings" element={<Listings />}   />
            <Route path="/item/:id" element={<ItemDetail />} />
          </Route>

          {/* ── Authenticated pages (with Sidebar) ── */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/bookings"  element={<Bookings />}  />
            <Route path="/add-item"  element={<AddItem />}   />
            <Route path="/profile"   element={<Profile />}   />
          </Route>

          {/* ── Admin Portal Pages ── */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<AdminAuth />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

/* ── Layout wrapper that shows the Navbar ── */
function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
