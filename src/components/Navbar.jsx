import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">"logo placeholder"</div>
      <ul className="navbar-links">
        <li><a href="#">Dashboard</a></li>
        <li><a href="#">Users</a></li>
        <li><a href="#">Tasks</a></li>
        <li><a href="#">Settings</a></li>
      </ul>
      <div className="navbar-bottom">
        <ul className="navbar-links">
          <li><a href="#">username</a></li>
          <li><a href="#">Logout</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
