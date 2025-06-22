import axios from "axios";
export const backendLocation = "http://localhost:3000";

// ✅ Sign up
export async function signUpFunction(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/user/signup`,
      requestBody
    );
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
}

// ✅ Login
export async function loginFunction(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/user/login`,
      requestBody,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
}

// ✅ Get logged-in user from cookie
export async function getUserByCookie() {
  try {
    const response = await axios.get(`${backendLocation}/user/getUser`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
}

// ✅ Add new post
export async function addPost(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/post/addPost`,
      requestBody,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
}

// ✅ Get initial feed
export async function getFeed(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/post/feed`,
      requestBody,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
}

// ✅ Get more posts (pagination/infinite scroll)
export async function getMoreFeed(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/post/moreFeed`,
      requestBody,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
}

// ✅ Like or unlike a post
export async function likePost(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/post/like`,
      requestBody,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        error: "Failed to like/unlike post.",
      }
    );
  }
}

// ✅ Add a comment to a post
export async function addComment(requestBody) {
  try {
    const response = await axios.post(
      `${backendLocation}/post/addComment`,
      requestBody,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        error: "Failed to add comment.",
      }
    );
  }
}

// ✅ Get up to 10 random users
export async function getRandomUsers() {
  try {
    const response = await axios.get(`${backendLocation}/friend/randomUsers`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        error: "Failed to fetch random users.",
      }
    );
  }
}

// ✅ Search users by name
export async function searchUsersByName(name) {
  try {
    const response = await axios.get(`${backendLocation}/friend/searchByName`, {
      params: { name },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        error: "Failed to search users.",
      }
    );
  }
}

// ✅ Get profile data (user info + post count)
export async function getProfileData(userId) {
  try {
    const response = await axios.post(
      `${backendLocation}/profile/getProfileData`,
      { userId },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        error: "Failed to get profile data.",
      }
    );
  }
}

// ✅ Update profile data
export async function updateProfileData(profileData) {
  try {
    const response = await axios.post(
      `${backendLocation}/profile/updateProfile`,
      profileData,
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        error: "Failed to update profile.",
      }
    );
  }
}

// ✅ Update profile image
export async function updateProfileImage(userId, file) {
  try {
    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("image", file); // field name must match multer: "image"

    const response = await axios.post(
      `${backendLocation}/user/updateProfileImage`,
      formData,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: "Failed to upload profile image",
      }
    );
  }
}

export async function logUserOut() {
  try {
    const response = await axios.get(`${backendLocation}/user/logout`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        success: false,
        message: "Failed to upload profile image",
      }
    );
  }
}
