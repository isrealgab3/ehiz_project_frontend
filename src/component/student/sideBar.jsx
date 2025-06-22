import React, { useState } from "react";
import {
  Home,
  Users,
  Briefcase,
  BookOpen,
  MessageSquare,
  GraduationCap,
  Calendar,
  Edit,
  Search,
  ChevronLeft,
  X,
  Expand,
  Upload,
  ImagePlus,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../css/student/sidebar.css";
import { CollapseSvg, ExpandSvg } from "../../svg";

export default function SideBar({
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse,
}) {
  const menuItems = [
    { icon: Home, text: "Home", to: "/studentHome/home" },
    { icon: Users, text: "Friends", to: "/studentHome/friends" },
    { icon: Briefcase, text: "Jobs", to: "/studentHome/jobs" },
    // { icon: BookOpen, text: "Courses", to: "/studentHome/courses" },
    // { icon: MessageSquare, text: "Messages", to: "/studentHome/messages" },
    // { icon: GraduationCap, text: "Alumni", to: "/studentHome/alumni" },
    // { icon: Calendar, text: "Events", to: "/studentHome/events" },
  ];
  const navigate = useNavigate();

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <div
        className={`sidebar ${isCollapsed ? "collapsed" : ""} ${
          isOpen ? "mobile-open" : ""
        }`}
      >
        <button className="mobile-close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div
          style={{ left: 20 }}
          className="sidebar-toggle"
          onClick={onToggleCollapse}
        >
          <ChevronLeft
            color="white"
            size={20}
            className={isCollapsed ? "rotate-180" : ""}
          />
          {/* {isCollapsed ? <ExpandSvg size={20}/> : <CollapseSvg size={20}/>} */}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) =>
                `nav-item${isActive ? " active" : ""}`
              }
              onClick={() => window.innerWidth <= 768 && onClose()}
            >
              <span className="nav-icon">
                <item.icon size={20} />
              </span>
              {!isCollapsed && <span className="nav-text">{item.text}</span>}
            </NavLink>
          ))}
        </nav>

        {!isCollapsed && (
          <div className="sidebar-footer">
            <div className="quick-actions">
              <h4 className="side-bar-section-title">Quick Actions</h4>
              <div
                onClick={() => {
                  navigate("/studentHome/createPost");
                }}
                className="quick-action-btn"
              >
                <Edit size={16} />
                <span>Create Post</span>
              </div>
              <div
                onClick={() => {
                  navigate("/studentHome/uploadImage");
                }}
                className="quick-action-btn"
              >
                <ImagePlus size={16} />
                <span>Upload Image</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
