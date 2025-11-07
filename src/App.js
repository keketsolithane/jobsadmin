import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { supabase } from './api/supabaseClient';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Jobs from './pages/Jobs';
import Applications from './pages/Applications';
import { Toaster } from 'react-hot-toast';
import './App.css';

function AppInner() {
  const [session, setSession] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(res => setSession(res.data.session || null));
    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => setSession(session));
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    navigate('/login');
  };

  return (
    <div className="app-container">
      <Toaster />
      {session && <Sidebar />}
      <div className="main-content">
        {session && <Navbar onSignOut={handleSignOut} />}
        <div className="page-content">
          <Routes>
            <Route path="/login" element={<Login onSignIn={(s) => { setSession(s); navigate('/'); }} />} />
            <Route path="/" element={<ProtectedRoute session={session}><Dashboard /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute session={session}><Users /></ProtectedRoute>} />
            <Route path="/jobs" element={<ProtectedRoute session={session}><Jobs /></ProtectedRoute>} />
            <Route path="/applications" element={<ProtectedRoute session={session}><Applications /></ProtectedRoute>} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  );
}
