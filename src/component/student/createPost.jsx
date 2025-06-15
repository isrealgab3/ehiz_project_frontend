import { useEffect, useState } from "react";
import { X, ImageIcon, Video, Upload } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../css/student/createPost.css";
import { addPost } from "../../../backendOperation";
import { useUser } from "../userContext";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";


export default function CreatePost() {
  const [postText, setPostText] = useState("");
  const [selectedImages, setSelectedImages] = useState([]);
  const [selectedVideos, setSelectedVideos] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreviews, setVideoPreviews] = useState([]);
  const naviagte  = useNavigate();
  // Access user context
  const {user,setUser} = useUser();



  const MAX_TOTAL_FILES = 3;

  const getTotalFiles = () => selectedImages.length + selectedVideos.length;

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));

    if (getTotalFiles() + imageFiles.length > MAX_TOTAL_FILES) {
      toast.error(
        `You can only upload up to ${MAX_TOTAL_FILES} files total (images + videos).`
      );
      return;
    }

    setSelectedImages((prev) => [...prev, ...imageFiles]);
    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviews((prev) => [...prev, e.target?.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleVideoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const videoFiles = files.filter((file) => file.type.startsWith("video/"));

    if (getTotalFiles() + videoFiles.length > MAX_TOTAL_FILES) {
      toast.error(
        `You can only upload up to ${MAX_TOTAL_FILES} files total (images + videos).`
      );
      return;
    }

    setSelectedVideos((prev) => [...prev, ...videoFiles]);
    videoFiles.forEach((file) => {
      const url = URL.createObjectURL(file);
      setVideoPreviews((prev) => [...prev, url]);
    });
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeVideo = (index) => {
    URL.revokeObjectURL(videoPreviews[index]);
    setSelectedVideos((prev) => prev.filter((_, i) => i !== index));
    setVideoPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!postText.trim()) {
      toast.error("Please enter some text for your post.");
      return;
    }

    const formData = new FormData();
    formData.append("text", postText);

    selectedImages.forEach((image) => {
      formData.append("images", image); // ✅ Not image_0, image_1
    });

    selectedVideos.forEach((video) => {
      formData.append("videos", video); // ✅ Not video_0, video_1
    });
    formData.append("userId", user?.id); // Assuming user.id is available

    const response = await addPost(formData);
    console.log(response);
    if (response?.success) {
      toast.success("Post created successfully!");
      // Reset form
      setPostText("");
      setSelectedImages([]);
      setSelectedVideos([]);
      setImagePreviews([]);
      videoPreviews.forEach((url) => URL.revokeObjectURL(url));
      setVideoPreviews([]);
      navigate("/studentHome/home"); // Redirect to home page
    } else {
      toast.error(response?.message || response?.response?.data?.error || "Failed to create post.");
    }

    console.log("Post data:", {
      text: postText,
      images: selectedImages,
      videos: selectedVideos,
    });
  };

  return (
    <div className="create-post-card">
      <div className="create-post-header">
        <h2 className="create-post-title">Create New Post</h2>
      </div>
      <div className="create-post-content">
        <form onSubmit={handleSubmit} className="create-post-form">
          {/* Text Input */}
          <div className="form-group">
            <label htmlFor="post-text" className="form-label">
              What's on your mind? *
            </label>
            <textarea
              id="post-text"
              placeholder="Share your thoughts with fellow alumni..."
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              className="post-textarea"
              required
            />
            <p className="character-count">{postText.length}/500 characters</p>
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label className="form-label media-label">
              <ImageIcon size={16} />
              Add Images (Optional)
            </label>
            <div className="upload-section">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="file-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="upload-button">
                <Upload size={16} />
                Choose Images
              </label>
            </div>

            {imagePreviews.length > 0 && (
              <div className="preview-grid image-grid">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="preview-item">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="preview-image"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="remove-button"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Video Upload */}
          <div className="form-group">
            <label className="form-label media-label">
              <Video size={16} />
              Add Videos (Optional)
            </label>
            <div className="upload-section">
              <input
                type="file"
                accept="video/*"
                multiple
                onChange={handleVideoUpload}
                className="file-input"
                id="video-upload"
              />
              <label htmlFor="video-upload" className="upload-button">
                <Upload size={16} />
                Choose Videos
              </label>
            </div>

            {videoPreviews.length > 0 && (
              <div className="preview-grid video-grid">
                {videoPreviews.map((preview, index) => (
                  <div key={index} className="preview-item video-item">
                    <video src={preview} className="preview-video" controls />
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      className="remove-button"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="submit-section">
            <button
              type="submit"
              className="submit-button"
              disabled={!postText.trim()}
            >
              Create Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
