import React, { useState, useEffect } from 'react';
import {
  Search,
  User,
  Briefcase,
  GraduationCap,
  BadgeCheck,
} from 'lucide-react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "../../css/friend.css";
import { getRandomUsers, searchUsersByName } from '../../../backendOperation';
import { useNavigate } from 'react-router-dom';

export default function Friends() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRandomUsers();
  }, []);

  const fetchRandomUsers = async () => {
    setIsLoading(true);
    try {
      const response = await getRandomUsers();
      setUsers(response?.users || []);
    } catch (error) {
      console.error("Error fetching random users:", error);
      toast.error("Failed to fetch alumni.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchRandomUsers();
      return;
    }

    setIsLoading(true);
    try {
      const response = await searchUsersByName(searchQuery);
      setUsers(response?.users || []);
    } catch (error) {
      console.error("Search failed:", error);
      toast.error("Failed to search alumni.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleUserClick = (userId) => {
    navigate(`/studentHome/profile/${userId}`);
  };

  return (
    <div className="friends-container">
      <div className="friends-header">
        <h1 className="friends-title">Alumni Directory</h1>
        <p className="friends-subtitle">Connect with fellow alumni from your university</p>
      </div>

      <div className="search-section">
        <div className="search-bar">
          <div className="search-input-container">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search by name, department, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="new-search-button"
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      <div className="users-section">
        <div className="users-count">
          {users.length} {users.length === 1 ? 'alumnus' : 'alumni'} found
        </div>

        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Searching alumni...</p>
          </div>
        ) : (
          <div className="users-grid">
            {users.map((user) => (
              <div
                key={user?._id}
                className="user-card"
                onClick={() => handleUserClick(user?._id)}
              >
                <div className="user-card-header">
                  <div className="user-avatar-container">
                    <div className="user-avatar">👤</div>
                  </div>
                  <div className="user-basic-info">
                    <h3 className="user-name">{user?.name || "Unnamed"}</h3>
                    <p className="user-title">{user?.currentJob || "Alumni"}</p>
                  </div>
                </div>

                <div className="user-details">
                  <div className="user-detail-item">
                    <Briefcase size={16} />
                    <span>{user?.currentJob || "N/A"}</span>
                  </div>
                  <div className="user-detail-item">
                    <GraduationCap size={16} />
                    <span>{user?.department || "N/A"}</span>
                  </div>
                  <div className="user-detail-item">
                    <BadgeCheck size={16} />
                    <span>
                      {Array.isArray(user?.skills) && user.skills.length > 0
                        ? user.skills.slice(0, 3).join(", ")
                        : "No skills listed"}
                    </span>
                  </div>
                </div>

                <div className="user-card-footer">
                  <span className="view-profile-text">Click to view profile</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && users.length === 0 && (
          <div className="no-results">
            <User size={48} />
            <h3>No alumni found</h3>
            <p>Try adjusting your search terms or browse all alumni</p>
            <button onClick={fetchRandomUsers} className="reset-search-btn">
              Show All Alumni
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
