import React, { useState, useEffect } from 'react';
import { MapPin, Briefcase, GraduationCap, Calendar, Mail, Phone, Edit3, Camera, Plus, X, Save, User, Award, Building } from 'lucide-react';
import '../../css/student/profile.css'; // Adjust the path as necessary

export default function Profile() {
  const [myProfile, setMyProfile] = useState(true); // Toggle this to test both views
  const [isEditing, setIsEditing] = useState(true);
  const [profileData, setProfileData] = useState({});
  const [editData, setEditData] = useState({});
  const [newSkill, setNewSkill] = useState('');

  // Template data
  const templateProfileData = {
    id: 1,
    name: "Sarah Johnson",
    avatar: "👩‍🎓",
    title: "Senior Software Engineer",
    company: "Google",
    location: "San Francisco, CA",
    graduationYear: "2020",
    department: "Computer Science",
    school: "Stanford University",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    bio: "Passionate software engineer with 4+ years of experience in full-stack development. I love building scalable applications and mentoring junior developers. Always excited to connect with fellow alumni and share experiences!",
    skills: ["JavaScript", "React", "Node.js", "Python", "AWS", "Docker", "GraphQL", "TypeScript"],
    joinedDate: "2020-09-15",
    postsCount: 24,
    connectionsCount: 156,
    isOnline: true
  };

  const otherUserData = {
    id: 2,
    name: "Michael Chen",
    avatar: "👨‍💼",
    title: "Product Manager",
    company: "Microsoft",
    location: "Seattle, WA",
    graduationYear: "2019",
    department: "Business Administration",
    school: "Stanford University",
    bio: "Product manager focused on building user-centric solutions. I enjoy working at the intersection of technology and business strategy.",
    skills: ["Product Strategy", "User Research", "Data Analysis", "Agile", "Figma", "SQL"],
    joinedDate: "2019-08-20",
    postsCount: 18,
    connectionsCount: 89,
    isOnline: false
  };

  useEffect(() => {
    // Load profile data based on whether it's user's own profile
    const data = myProfile ? templateProfileData : otherUserData;
    setProfileData(data);
    setEditData(data);
  }, [myProfile]);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) {
      setEditData({ ...profileData });
    }
  };

  const handleSave = () => {
    setProfileData({ ...editData });
    setIsEditing(false);
    // TODO: Save to backend
    console.log('Saving profile data:', editData);
  };

  const handleCancel = () => {
    setEditData({ ...profileData });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !editData.skills.includes(newSkill.trim())) {
      setEditData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setEditData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // TODO: Upload image to backend
      console.log('Uploading image:', file);
      // For now, just show a placeholder
    }
  };

  return (
    <div className="profile-container" style={{paddingLeft:20}}>
      <div className="profile-header">
        <div className="profile-cover">
          <div className="profile-avatar-section">
            <div className="profile-avatar-container">
              <div className="profile-avatar">
                {profileData.avatar || "👤"}
              </div>
              {profileData.isOnline && <div className="online-indicator"></div>}
              {myProfile && (
                <label className="avatar-upload-btn">
                  <Camera size={16} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>
            
            <div className="profile-basic-info">
              <h1 className="profile-name">{profileData.name}</h1>
              <p className="profile-title">{profileData.title}</p>
              <div className="profile-meta">
                <span className="profile-meta-item">
                  <Building size={16} />
                  {profileData.company}
                </span>
                <span className="profile-meta-item">
                  <MapPin size={16} />
                  {profileData.location}
                </span>
              </div>
            </div>

            {myProfile && (
              <div className="profile-actions">
                {!isEditing ? (
                  <button className="edit-profile-btn" onClick={handleEditToggle}>
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button className="save-btn" onClick={handleSave}>
                      <Save size={16} />
                      Save
                    </button>
                    <button className="cancel-btn" onClick={handleCancel}>
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-main">
          <div className="profile-section">
            <h2 className="section-title">About</h2>
            {myProfile && isEditing ? (
              <textarea
                className="bio-input"
                value={editData.bio || ''}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder="Tell us about yourself..."
                rows={4}
              />
            ) : (
              <p className="profile-bio">{profileData.bio}</p>
            )}
          </div>

          <div className="profile-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-container">
              {(isEditing ? editData.skills : profileData.skills)?.map((skill, index) => (
                <div key={index} className="skill-tag">
                  <span>{skill}</span>
                  {myProfile && isEditing && (
                    <div
                      className="remove-skill-btn"
                      onClick={() => handleRemoveSkill(skill)}
                    >
                      <X size={12} />
                    </div>
                  )}
                </div>
              ))}
              
              {myProfile && isEditing && (
                <div className="add-skill-container">
                  <input
                    type="text"
                    className="skill-input"
                    placeholder="Add a skill"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                  />
                  <div className="add-skill-btn" onClick={handleAddSkill}>
                    <Plus size={16} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {myProfile && isEditing && (
            <div className="profile-section">
              <h2 className="section-title">Edit Information</h2>
              <div className="edit-form">
                <div className="form-group">
                  <label>Current Position</label>
                  <input
                    type="text"
                    value={editData.title || ''}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Your current job title"
                  />
                </div>
                
                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text"
                    value={editData.company || ''}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    placeholder="Current company"
                  />
                </div>
                
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={editData.location || ''}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="Your current location"
                  />
                </div>
                
                <div className="form-group">
                  <label>School</label>
                  <input
                    type="text"
                    value={editData.school || ''}
                    onChange={(e) => handleInputChange('school', e.target.value)}
                    placeholder="University/School name"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Department</label>
                    <input
                      type="text"
                      value={editData.department || ''}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      placeholder="Your major/department"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Graduation Year</label>
                    <input
                      type="text"
                      value={editData.graduationYear || ''}
                      onChange={(e) => handleInputChange('graduationYear', e.target.value)}
                      placeholder="Year of graduation"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="profile-sidebar">
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-number">{profileData.postsCount}</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{profileData.connectionsCount}</span>
              <span className="stat-label">Connections</span>
            </div>
          </div>

          <div className="profile-info-card">
            <h3 className="info-card-title">Information</h3>
            <div className="info-items">
              <div className="info-item">
                <GraduationCap size={18} />
                <div className="info-content">
                  <span className="info-label">Education</span>
                  <span className="info-value">
                    {profileData.school} • {profileData.department} • Class of {profileData.graduationYear}
                  </span>
                </div>
              </div>
              
              <div className="info-item">
                <Briefcase size={18} />
                <div className="info-content">
                  <span className="info-label">Current Role</span>
                  <span className="info-value">{profileData.title} at {profileData.company}</span>
                </div>
              </div>
              
              <div className="info-item">
                <MapPin size={18} />
                <div className="info-content">
                  <span className="info-label">Location</span>
                  <span className="info-value">{profileData.location}</span>
                </div>
              </div>
              
              <div className="info-item">
                <Calendar size={18} />
                <div className="info-content">
                  <span className="info-label">Joined</span>
                  <span className="info-value">
                    {new Date(profileData.joinedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long'
                    })}
                  </span>
                </div>
              </div>

              {myProfile && (
                <>
                  <div className="info-item">
                    <Mail size={18} />
                    <div className="info-content">
                      <span className="info-label">Email</span>
                      <span className="info-value">{profileData.email}</span>
                    </div>
                  </div>
                  
                  <div className="info-item">
                    <Phone size={18} />
                    <div className="info-content">
                      <span className="info-label">Phone</span>
                      <span className="info-value">{profileData.phone}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}