import React, { useEffect, useState } from "react";
import {
  Heart,
  MessageCircle,
  Copy,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";
import "../../css/student/studentHome.css";
import {
  getFeed,
  getMoreFeed,
  likePost,
  addComment,
  backendLocation,
} from "../../../backendOperation";
import { useUser } from "../userContext";
import { toast } from "react-toastify";

export default function StudentHome() {
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [activePost, setActivePost] = useState(null);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    fetchInitialFeed();
  }, []);

  const fetchInitialFeed = async () => {
    try {
      const data = await getFeed({ userId: user?.id });
      // Initialize currentMediaIndex for posts with media
      const postsWithMediaIndex =
        data?.map((post) => ({
          ...post,
          currentMediaIndex: 0,
        })) || [];
      setPosts(postsWithMediaIndex);
    } catch (err) {
      toast.error("Failed to load feed.");
    }
  };

  const handleLike = async (postId) => {
    const post = posts.find((p) => p._id === postId);
    if (!post) return;

    const newLikeStatus = !post.likedByUser;

    try {
      const response = await likePost({
        userId: user?.id,
        postId,
        like: newLikeStatus,
      });
      setPosts(
        posts.map((p) =>
          p._id === postId
            ? {
                ...p,
                likedByUser: response.likedByUser,
                likes: response.totalLikes,
              }
            : p
        )
      );
    } catch (err) {
      toast.error("Failed to update like.");
    }
  };

  const handleAddComment = async (postId) => {
    if (!newComment.trim()) return;

    try {
      const response = await addComment({
        userId: user?.id,
        postId,
        comment: newComment,
      });

      setPosts(
        posts.map((p) =>
          p._id === postId ? { ...p, comments: response.comments } : p
        )
      );

      setNewComment("");
    } catch (err) {
      toast.error("Failed to add comment.");
    }
  };

  const handleCopyLink = (postId) => {
    const postUrl = `${window.location.origin}/post/${postId}`;
    navigator.clipboard.writeText(postUrl);
    toast.success("Post link copied to clipboard!");
  };

  const handleMediaNavigation = (postId, direction) => {
    setPosts(
      posts.map((post) => {
        if (post._id === postId) {
          const totalMedia =
            (post.images?.length || 0) + (post.videos?.length || 0);
          if (totalMedia > 1) {
            const currentIndex = post.currentMediaIndex || 0;
            const newIndex =
              direction === "next"
                ? (currentIndex + 1) % totalMedia
                : (currentIndex - 1 + totalMedia) % totalMedia;
            return { ...post, currentMediaIndex: newIndex };
          }
        }
        return post;
      })
    );
  };

  const renderPostMedia = (post) => {
    const images = post.images || [];
    const videos = post.videos || [];
    const allMedia = [...images, ...videos];

    if (allMedia.length === 0) return null;

    const currentIndex = post.currentMediaIndex || 0;
    const currentMedia = allMedia[currentIndex];
    const isVideo = videos.includes(currentMedia);

    return (
      <div className="media-slider">
        {isVideo ? (
          <video
            src={`${backendLocation}/uploads/${currentMedia}`}
            controls
            className="post-media"
            poster={`/uploads/thumbnails/${currentMedia.replace(
              /\.[^/.]+$/,
              ""
            )}_thumb.jpg`}
          />
        ) : (
          <img
            src={`${backendLocation}/uploads/${currentMedia}`}
            alt={`Post media ${currentIndex + 1}`}
            className="post-media"
          />
        )}

        {allMedia.length > 1 && (
          <div className="media-navigation">
            <div
              onClick={() => handleMediaNavigation(post._id, "prev")}
              className="nav-button prev"
            >
              <ChevronLeft size={24} />
            </div>
            <div
              onClick={() => handleMediaNavigation(post._id, "next")}
              className="nav-button next"
            >
              <ChevronRight size={24} />
            </div>
            <div className="media-indicators">
              {allMedia.map((media, index) => (
                <span
                  key={index}
                  className={`indicator ${
                    index === currentIndex ? "active" : ""
                  } ${videos.includes(media) ? "video" : "image"}`}
                />
              ))}
            </div>
            <div className="media-counter">
              {currentIndex + 1} / {allMedia.length}
            </div>
          </div>
        )}
      </div>
    );
  };

  useEffect(()=>{
    console.log(posts)
  },[posts])

  return (
    <div className="student-home">
      <div className="layout-container">
        <div className="posts-container">
          <div className="posts-feed">
            {posts.map((post,index) => (

              <div
                key={post._id}
                className={`post-card ${
                  activePost === post._id ? "active" : ""
                }`}
                // style={{ marginTop: index === 0 &&( post?.videos || post?.images) ? 60 : "" }}
              >
                <div className="post-header">
                  <div className="post-user-info">
                   <div
  className="post-avatar"
  style={{
    backgroundImage: `url("${backendLocation}/uploads/profile/${post?.author?.profileImage}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
  }}
>
  {/* optional fallback */}
</div>


                    <div className="post-user-details">
                      <h4 className="post-username">{post.author?.name}</h4>
                      <p className="post-user-title">
                        {post.author?.title || "Alumni"}
                      </p>
                      <span className="post-time">
                        {new Date(post.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <button className="post-menu-btn">
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                <div className="post-content">
                  <p className="post-text">{post.content}</p>
                  {renderPostMedia(post)}
                </div>

                <div className="post-stats">
                  <span className="post-stat">
                    {post?.likes?.length}{" "}
                    {post?.likes?.length === 1 ? "like" : "likes"}
                  </span>
                  <span className="post-stat">
                    {post.comments?.length || 0}{" "}
                    {(post.comments?.length || 0) === 1
                      ? "comment"
                      : "comments"}
                  </span>
                </div>

                <div className="post-actions">
                  <button
                    className={`action-btn ${post.likedByUser ? "liked" : ""}`}
                    onClick={() => handleLike(post._id)}
                  >
                    <Heart
                      size={20}
                      fill={post.likedByUser ? "#ff4757" : "none"}
                    />
                    <span>Like</span>
                  </button>
                  <button
                    className={`action-btn ${
                      activePost === post._id ? "active" : ""
                    }`}
                    onClick={() =>
                      setActivePost(activePost === post._id ? null : post._id)
                    }
                  >
                    <MessageCircle size={20} />
                    <span>Comments</span>
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => handleCopyLink(post._id)}
                  >
                    <Copy size={20} />
                    <span>Copy Link</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Comments Section */}
        {activePost && (
          <div className="comments-section desktop-comments"  style={{ marginTop:(activePost.videos || activePost.images) ? 60 : "" }}>
            <div className="comments-header">
              <h3>Comments</h3>
              <button
                className="close-comments"
                onClick={() => setActivePost(null)}
              >
                ×
              </button>
            </div>

            <div className="comments-list">
              {posts
                .find((p) => p._id === activePost)
                ?.comments?.map((comment, idx) => (
                  <div key={idx} className="comment-item">
                    <div className="comment-avatar">
                      {comment.user?.avatar || "👤"}
                    </div>
                    <div className="comment-content">
                      <div className="comment-user-info">
                        <span className="comment-username">
                          {comment.user?.name}
                        </span>
                        <span className="comment-time">
                          {new Date(comment.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="comment-text">{comment.comment}</p>
                    </div>
                  </div>
                )) || []}
              {!posts.find((p) => p._id === activePost)?.comments?.length && (
                <div className="no-comments">
                  No comments yet. Be the first to comment!
                </div>
              )}
            </div>

            <div className="add-comment-section">
              <div className="comment-input-container">
                <div className="user-avatar comment-avatar">
                  {user?.avatar || "👤"}
                </div>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="comment-input"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleAddComment(activePost);
                  }}
                />
              </div>
              <button
                className="post-comment-btn"
                onClick={() => handleAddComment(activePost)}
              >
                Post
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Comments Modal */}
      {activePost && (
        <div className="comments-modal mobile-comments">
          <div
            className="modal-overlay"
            onClick={() => setActivePost(null)}
          ></div>
          <div className="modal-content">
            <div className="comments-header">
              <h3>Comments</h3>
              <button
                className="close-comments"
                onClick={() => setActivePost(null)}
              >
                ×
              </button>
            </div>

            <div className="comments-list">
              {posts
                .find((p) => p._id === activePost)
                ?.comments?.map((comment, idx) => (
                  <div key={idx} className="comment-item">
                    <div className="comment-avatar">
                      {comment.user?.avatar || "👤"}
                    </div>
                    <div className="comment-content">
                      <div className="comment-user-info">
                        <span className="comment-username">
                          {comment.user?.name}
                        </span>
                        <span className="comment-time">
                          {new Date(comment.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="comment-text">{comment.comment}</p>
                    </div>
                  </div>
                )) || []}
              {!posts.find((p) => p._id === activePost)?.comments?.length && (
                <div className="no-comments">
                  No comments yet. Be the first to comment!
                </div>
              )}
            </div>

            <div className="add-comment-section">
              <div className="comment-input-container">
                <div className="user-avatar comment-avatar">
                  {user?.avatar || "👤"}
                </div>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="comment-input"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleAddComment(activePost);
                  }}
                />
              </div>
              <button
                className="post-comment-btn"
                onClick={() => handleAddComment(activePost)}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
