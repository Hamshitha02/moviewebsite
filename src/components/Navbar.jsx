import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../contexts/ThemeContext';
import { Moon, Sun, MonitorPlay, Heart } from 'lucide-react';
import SearchBar from './SearchBar';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <MonitorPlay size={28} className="brand-icon" />
          <span>StreamLine</span>
        </Link>
        
        <div className="nav-center">
          <SearchBar />
        </div>

        <div className="nav-right">
          <Link to="/favorites" className="nav-link" aria-label="Favorites">
            <Heart size={20} />
            <span className="nav-label">Favorites</span>
          </Link>
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
