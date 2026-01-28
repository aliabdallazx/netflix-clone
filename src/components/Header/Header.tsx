import React, { useState, useEffect } from 'react';
import { FaSearch, FaBell, FaCaretDown } from 'react-icons/fa';
import styles from './Header.module.scss';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Implement search functionality
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.leftSection}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix"
          className={styles.logo}
        />
        <nav className={styles.nav}>
          <a href="/" className={styles.active}>Home</a>
          <a href="/">TV Shows</a>
          <a href="/">Movies</a>
          <a href="/">New & Popular</a>
          <a href="/">My List</a>
          <a href="/">Browse by Languages</a>
        </nav>
      </div>

      <div className={styles.rightSection}>
        <form
          className={`${styles.searchForm} ${showSearch ? styles.show : ''}`}
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search movies..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className={styles.searchSubmit}>
            <FaSearch />
          </button>
        </form>
        <button
          className={styles.searchButton}
          onClick={() => setShowSearch(!showSearch)}
        >
          <FaSearch />
        </button>
        <button className={styles.iconButton}>
          <FaBell />
        </button>
        <div className={styles.profile}>
          <img
            src="https://i.pravatar.cc/32"
            alt="Profile"
            className={styles.profileImage}
          />
          <FaCaretDown className={styles.caret} />
        </div>
      </div>
    </header>
  );
};

export default Header;