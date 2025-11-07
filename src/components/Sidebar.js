import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <Link to="/"><div className="sidebar-card dashboard">Dashboard</div></Link>
      <Link to="/users"><div className="sidebar-card users">Users</div></Link>
      <Link to="/jobs"><div className="sidebar-card jobs">Jobs</div></Link>
      <Link to="/applications"><div className="sidebar-card applications">Applications</div></Link>
    </div>
  );
}
