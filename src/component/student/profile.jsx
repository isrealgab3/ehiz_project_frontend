import React, { useState, useEffect } from "react";
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Calendar,
  Mail,
  Phone,
  Edit3,
  Camera,
  Plus,
  X,
  Save,
  Building,
} from "lucide-react";
import "../../css/student/profile.css";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useUser } from "../userContext";
import {
  backendLocation,
  getProfileData,
  updateProfileData,
} from "../../../backendOperation";

export default function Profile() {
  const { userId } = useParams();
  const { user } = useUser();
  console.log(`user is `, user);

  const [myProfile, setMyProfile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({});
  const [editData, setEditData] = useState({});
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    console.log(profileData);
  }, [profileData]);

  useEffect(() => {
    if (userId === user?.id) {
      setMyProfile(true);
      // setProfileData(user);
      setEditData(user);
      fetchUserProfile();
    } else {
      fetchUserProfile();
    }
  }, [userId, user]);

  async function fetchUserProfile() {
    try {
      const response = await getProfileData(userId);
      console.log(response);
      if (response) {
        const joinedDate = response.createdAt || new Date().toISOString();
        const profile = {
          ...response?.user,
          postCount: response?.postCount,
          bio: response?.user.bio || "No bio yet.",
          skills: response?.user.skills || [],
          postsCount: response?.user.postsCount || 0,
          connectionsCount: response?.user.connectionsCount || 0,
          joinedDate,
        };
        setProfileData(profile);
        setEditData(profile);
      } else {
        toast.error("Failed to load profile");
      }
    } catch (error) {
      toast.error("Error loading profile");
      console.error(error);
    }
  }

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) setEditData({ ...profileData });
  };

  const handleSave = async () => {
    try {
      const payload = {
        userId: user?.id,
        bio: editData.bio,
        skills: editData.skills,
        currentJob: editData.currentJob || "",
        company: editData.company || "",
        location: editData.location || "",
        school: editData.school || "",
        department: editData.department || "",
        graduationYear: editData.graduationYear || "",
        phone: editData.phone || "",
      };

      const res = await updateProfileData(payload);
      if (res.success) {
        setProfileData({ ...editData });
        toast.success("Profile updated successfully");
      } else {
        toast.error(res.error || "Failed to update profile");
      }
    } catch (err) {
      toast.error("Update failed");
      console.error(err);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...profileData });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !editData.skills?.includes(newSkill.trim())) {
      setEditData((prev) => ({
        ...prev,
        skills: [...(prev.skills || []), newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setEditData((prev) => ({
      ...prev,
      skills: prev.skills?.filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Uploading image:", file);
    }
  };

  return (
    <div className="profile-container" style={{ paddingLeft: 0 }}>
      <div className="profile-header">
        <div className="profile-cover">
          <div className="profile-avatar-section">
            <div className="profile-avatar-container">
              <div
                className="profile-avatar"
                style={{
                  backgroundImage: `url(${backendLocation}/uploads/profile/${profileData?.profileImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundPosition: "center",
                  borderRadius: "50%",
                }}
              >
                {/* {profileData?.avatar || "👤"} */}
              </div>
              {/* {myProfile && (
                <label className="avatar-upload-btn">
                  <Camera size={16} />
                  <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                </label>
              )} */}
            </div>

            <div className="profile-basic-info">
              <h1 className="profile-name">{profileData?.name}</h1>
              <p className="profile-title">{profileData?.currentJob}</p>
              <div className="profile-meta">
                <span className="profile-meta-item">
                  <Building size={16} /> {profileData?.company}
                </span>
                <span className="profile-meta-item">
                  <MapPin size={16} /> {profileData?.location}
                </span>
              </div>
            </div>

            {myProfile && (
              <div className="profile-actions">
                {!isEditing ? (
                  <button
                    className="edit-profile-btn"
                    onClick={handleEditToggle}
                  >
                    <Edit3 size={16} /> Edit Profile
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button className="save-btn" onClick={handleSave}>
                      <Save size={16} /> Save
                    </button>
                    <button className="cancel-btn" onClick={handleCancel}>
                      <X size={16} /> Cancel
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
                value={editData.bio || ""}
                onChange={(e) => handleInputChange("bio", e.target.value)}
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p className="profile-bio">{profileData?.bio || "No bio yet."}</p>
            )}
          </div>

          <div className="profile-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-container">
              {(isEditing ? editData.skills : profileData.skills)?.map(
                (skill, index) => (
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
                )
              )}
              {myProfile && isEditing && (
                <div className="add-skill-container">
                  <input
                    type="text"
                    className="skill-input"
                    placeholder="Add a skill"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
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
                {[
                  ["currentJob", "Current Position"],
                  ["company", "Company"],
                  ["location", "Location"],
                  ["school", "School"],
                  ["department", "Department"],
                  ["graduationYear", "Graduation Year"],
                  ["phone", "Phone Number"],
                ].map(([field, label]) => (
                  <div key={field} className="form-group">
                    <label>{label}</label>
                    <input
                      type={field === "phone" ? "tel" : "text"}
                      value={editData?.[field] || ""}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      placeholder={label}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="profile-sidebar">
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-number">{profileData?.postCount || 0}</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                {profileData?.connectionsCount || 0}
              </span>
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
                    {profileData?.school} • {profileData?.department} • Class of{" "}
                    {profileData?.graduationYear}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <Briefcase size={18} />
                <div className="info-content">
                  <span className="info-label">Current Role</span>
                  <span className="info-value">
                    {profileData?.currentJob} at {profileData?.company}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <MapPin size={18} />
                <div className="info-content">
                  <span className="info-label">Location</span>
                  <span className="info-value">{profileData?.location}</span>
                </div>
              </div>
              <div className="info-item">
                <Calendar size={18} />
                <div className="info-content">
                  <span className="info-label">Joined</span>
                  <span className="info-value">
                    {new Date(profileData?.joinedDate || "").toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                      }
                    )}
                  </span>
                </div>
              </div>
              {myProfile && (
                <>
                  <div className="info-item">
                    <Mail size={18} />
                    <div className="info-content">
                      <span className="info-label">Email</span>
                      <span className="info-value">{profileData?.email}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <Phone size={18} />
                    <div className="info-content">
                      <span className="info-label">Phone</span>
                      <span className="info-value">
                        {profileData?.phone || "N/A"}
                      </span>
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
