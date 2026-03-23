import React from 'react';
import './TopNavbar.css';
import SearchBar from './SearchBar';

const TopNavbar = () => {
  return (
    <nav className="top-navbar">
      <div className="navbar-logo"></div>
      <h1 className="navbar-title">Task</h1>

      <nav>
        <SearchBar />
      </nav>
    </nav>
  );
};

export default TopNavbar;
