import React from 'react';
import './TopNavbar.css';

const TopNavbar = () => {
  return (
    <nav className="top-navbar">
      <div className="navbar-logo"></div>
      <h1 className="navbar-title">Task</h1>

      <input type="text" className="navbar-search" placeholder="Search..." />
    
    </nav>
  );
};

export default TopNavbar;
