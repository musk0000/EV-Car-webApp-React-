import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  QuestionMarkCircleIcon,
  GlobeAltIcon,
  UserIcon,
} from '@heroicons/react/24/solid';
import { useTranslation } from 'react-i18next';
import './Navbar.css'; // your existing CSS file

const Navbar = () => {
  const { i18n } = useTranslation();
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLangDropdown(false);
  };

  return (
    <header className="navbar">
      {/* Tesla Logo */}
      <div className="logo">
        <Link to="/">
          <img
            src="https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Wordmark-Black-Logo.wine.svg"
            alt="Tesla"
            className="logo-img"
          />
        </Link>
      </div>

      {/* Center Nav Links */}
      <nav className="nav-links">
        <Link to="/vehicles">Vehicles</Link>
        <Link to="/energy">Energy</Link>
        <Link to="/charging">Charging</Link>
        <Link to="/discover">Discover</Link>
        <Link to="/shop">Shop</Link>
      </nav>

      {/* Right Icons */}
      <div className="icon-group">
        <IconWrapper>
          <QuestionMarkCircleIcon className="icon" />
        </IconWrapper>

        {/* Globe Icon with Dropdown */}
        <div className="icon-wrapper language-icon">
          <GlobeAltIcon
            className="icon"
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            style={{ cursor: 'pointer' }}
          />
          {showLangDropdown && (
            <div className="dropdown">
              <button onClick={() => changeLanguage('en')}>English</button>
              <button onClick={() => changeLanguage('fr')}>Français</button>
            </div>
          )}
        </div>

        <IconWrapper>
          <UserIcon className="icon" />
        </IconWrapper>
      </div>
    </header>
  );
};

const IconWrapper = ({ children }) => (
  <div className="icon-wrapper">
    {children}
  </div>
);

export default Navbar;
