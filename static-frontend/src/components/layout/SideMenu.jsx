/**
 * SideMenu Component
 * Navigation sidebar with user profile
 */

import React from "react";
import { IoIosSettings } from "react-icons/io";
import logo from "../../assets/wsa-logo.jpg";
import "../../css/sidemenu/SideMenu.css";
import { CiUser } from "react-icons/ci";
import { AiOutlineHome, AiOutlineSearch, AiOutlineHeart } from "react-icons/ai";
import { useAuth } from "../../context/AuthContext";

const SideMenu = ({ setView, view }) => {
  const { user, isAuthenticated } = useAuth();

  const getNavBtnClass = (item) =>
    `sidemenu-nav-btn ${view === item ? "active" : ""}`;

  return (
    <>
      <aside className="sidemenu-root">
        {/* Logo */}
        <div className="sidemenu-header">
          <img src={logo} alt="wsa-logo" className="sidemenu-logo-img" />
          <h2 className="sidemenu-logo-title">Synthesia</h2>
        </div>

        {/* Navigation */}
        <nav className="sidemenu-nav" aria-label="Main navigation">
          <ul className="sidemenu-nav-list">
            <li>
              <button
                className={getNavBtnClass("home")}
                onClick={() => setView("home")}
              >
                <AiOutlineHome className="sidemenu-nav-icon" size={18} />
                <span>Home</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => setView("search")}
                className={getNavBtnClass("search")}
              >
                <AiOutlineSearch className="sidemenu-nav-icon" size={18} />
                <span>Search</span>
              </button>
            </li>
            <li>
              <button
                className={getNavBtnClass("favourite")}
                onClick={() => setView("favourite")}
              >
                <AiOutlineHeart size={18} />
                <span>Favourites</span>
                {!isAuthenticated && (
                  <span className="sidemenu-login-badge">🔒</span>
                )}
              </button>
            </li>
          </ul>
        </nav>

        <div className="flex-1"></div>

        {/* User Profile Section */}
        <div className="sidemenu-profile-row">
          <div className="profile-placeholder">
            {isAuthenticated && user?.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="profile-avatar"
              />
            ) : (
              <CiUser size={30} />
            )}
          </div>

          <div className="sidemenu-username-wrapper">
            <div className="sidemenu-username">
              {isAuthenticated && user ? user.name : "Guest"}
            </div>
            {isAuthenticated && (
              <div className="sidemenu-user-email">{user?.email}</div>
            )}
          </div>

          <div className="settings-container">
            <button type="button" className="sidemenu-settings-btn">
              <IoIosSettings size={20} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SideMenu;
