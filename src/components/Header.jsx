import React, { useState } from 'react';
import '../styles/Header.css';

const Header = () => {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      // You can implement search results page here
      console.log('Search for:', searchQuery);
      // Example: navigate('/search', { state: { query: searchQuery } })
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="netflix-logo">NETFLIX</span>
        </div>

        <nav className="nav-menu">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#trending">Trending</a></li>
            <li><a href="#mylist">My List</a></li>
            <li><a href="#new">New & Popular</a></li>
          </ul>
        </nav>

        <div className="header-right">
          <div className={`search-box ${isSearchActive ? 'active' : ''}`}>
            <input
              type="text"
              placeholder="Search movies, shows, actors..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyPress={handleSearchSubmit}
              onFocus={() => setIsSearchActive(true)}
              onBlur={() => {
                if (!searchQuery) setIsSearchActive(false);
              }}
            />
            <span className="search-icon">🔍</span>
          </div>
          <div className="user-profile">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Netflix" alt="User" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
