import React, { useState } from "react";
import { Menu, Search, Bell, User, Settings, LogOut } from "lucide-react";
import "../../css/student/navbar.css";
import { useNavigate } from "react-router-dom";
import { useUser } from "../userContext";
import { logUserOut } from "../../../backendOperation";
import { toast } from "react-toastify";

export default function NavBar({ onToggleSidebar }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();
  const {user,setUser}  = useUser()

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  async function removeUser() {
    try {
     const response = await logUserOut()
     if (response.success) {
        setUser(null); // Clear user context
        navigate("/login"); // Redirect to login page
      } else {
        console.log(response)
        toast.error("Logout failed:", response?.message || response?.error || response?.response?.data?.message || "Unknown error");
      }
    } catch (error) {
      console.error("Error logging out:", error);
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Hamburger Menu for Mobile */}
        <button className="hamburger-menu" onClick={onToggleSidebar}>
          <Menu color="white" size={24} />
        </button>

        {/* Logo/Brand */}
        <div className="navbar-brand">
          <div className="brand-icon">🎓</div>
          <span className="brand-text">GRADLINK</span>
        </div>

        {/* Search Bar */}
        <div className="navbar-search">
          <div className="search-container">
            <Search className="search-icon-left" size={20} />
            <input
              type="text"
              placeholder="Search users, posts, jobs..."
              className="search-input"
            />
            {/* <button className="search-button">
              <Search size={18} />
            </button> */}
          </div>
        </div>

        {/* Right Section */}
        <div className="navbar-actions">
          {/* Notifications */}
          {/* <button className="notification-button"> */}
            {/* <Bell size={30} /> */}
            {/* 🔔 */}
            {/* <span className="notification-badge">3</span>
          </button> */}

          {/* Profile Menu */}
          <div className="profile-menu-container">
            <button className="profile-button" onClick={toggleProfileMenu}>
              {/* <User size={20} /> */}
              👤
            </button>

            {showProfileMenu && (
              <div className="profile-dropdown">
                <div onClick={(()=>{
                  navigate(`/studentHome/profile/${user.id}`);
                  setShowProfileMenu(false);
                })} href="#" className="dropdown-item">
                  <User size={16} />
                  <span>View Profile</span>
                </div>
                {/* <a href="#" className="dropdown-item">
                  <Settings size={16} />
                  <span>Settings</span>
                </a> */}
                <div className="dropdown-divider"></div>
                <a href="#" className="dropdown-item logout" onClick={(()=>{
                  removeUser()
                })}>
                  <LogOut size={16} />
                  <span>Logout</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}