import React, { useState, useRef } from 'react';
import { Camera, Upload, X, User, Check } from 'lucide-react';
import "../../css/student/uploadImage.css";
import { toast } from 'react-toastify';
import { updateProfileImage } from '../../../backendOperation';
import { useUser } from '../userContext';
import { backendLocation } from '../../../backendOperation';

export default function ProfileImageUpload() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const { user } = useUser();

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(file);
        setImagePreview(e.target.result);
        setUploadSuccess(false);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error('Please select a valid image file');
    }
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleUpload = async () => {
    if (!selectedImage || !user?.id) return;

    setIsUploading(true);
    try {
      const response = await updateProfileImage(user?.id, selectedImage);
      if (response?.success) {
        toast.success(response?.message || "Image uploaded");
        setUploadSuccess(true);

        setTimeout(() => {
          setSelectedImage(null);
          setImagePreview(null);
          setUploadSuccess(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }, 2000);
      } else {
        toast.error(response?.message || "Failed to upload image");
      }
    } catch (err) {
      console.error(err);
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setUploadSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="profile-image-upload">
      <div className="upload-header">
        <h3 className="upload-title">Profile Picture</h3>
        <p className="upload-subtitle">Upload a new profile picture</p>
      </div>

      <div className="upload-content">
        <div className="current-image-card">
          <div className="current-avatar">
            {user?.profileImage ? (
              <img
                src={`${backendLocation}/uploads/profile/${user?.profileImage}`}
                alt="Current profile"
                className="avatar-img"
              />
            ) : (
              <div className="avatar-placeholder">
                <User size={40} />
              </div>
            )}
          </div>
          <p className="current-label">Current Picture</p>
        </div>

        <div className="upload-card">
          {!imagePreview ? (
            <div
              className={`upload-area ${dragActive ? 'drag-active' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="upload-icon">
                <Camera size={32} />
              </div>
              <h4>Upload New Picture</h4>
              <p>Drag and drop or click to browse</p>
              <span className="file-types">JPG, PNG, GIF (Max 5MB)</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="file-input"
              />
            </div>
          ) : (
            <div className="preview-section">
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" className="preview-img" />
              </div>

              <div className="preview-info">
                <p className="file-name">{selectedImage?.name}</p>
                <p className="file-size">
                  {(selectedImage?.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

              <div className="preview-actions">
                <button className="remove-btn" onClick={handleRemove} disabled={isUploading}>
                  <X size={16} /> Remove
                </button>
                <button className="change-btn" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                  <Upload size={16} /> Change
                </button>
                <button className="upload-btn" onClick={handleUpload} disabled={isUploading || uploadSuccess}>
                  {isUploading ? (
                    <>
                      <div className="loading-spinner"></div>
                      Uploading...
                    </>
                  ) : uploadSuccess ? (
                    <>
                      <Check size={16} />
                      Uploaded!
                    </>
                  ) : (
                    <>
                      <Upload size={16} />
                      Upload
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {uploadSuccess && (
        <div className="success-message">
          <Check size={20} />
          Profile picture updated successfully!
        </div>
      )}
    </div>
  );
}
