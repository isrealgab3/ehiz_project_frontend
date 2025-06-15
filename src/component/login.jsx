import React, { useState } from "react";
import "../css/login.css";
import logo from "../../src/assets/images/mtuLogoImage.jpeg";
import { EyeOpenIcon, EyeCloseIcon } from "../../src/svg.jsx";
import { toast, ToastContainer } from "react-toastify";
import { loginFunction } from "../../backendOperation.js";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { useUser } from "./userContext.jsx";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useUser(); // Access context

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (!loading) {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const togglePasswordVisibility = () => {
    if (!loading) setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await loginFunction(formData);
      if (response?.success) {
        console.log(response)
        toast.success(response?.message || "User logged in successfully");

        // Save user to context
        setUser(response.user);

        navigate("/studentHome/home");
      } else {
        toast.error(
          response?.response?.data?.message ||
            response?.message ||
            "Unknown error"
        );
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <ToastContainer />
      <div className="background-decoration">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-header">
          <div className="form-logo-container">
            <img src={logo} alt="School Logo" className="form-logo" />
          </div>
          <h2 className="form-title">Welcome Back</h2>
          <p className="form-subtitle">Sign in to your account</p>
        </div>

        <div className="form-body">
          <div className="input-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label className="form-label">Password</label>
            <div className="password-field">
              <input
                className="form-input"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={loading}
              />
              <span
                className="toggle-visibility"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <EyeOpenIcon /> : <EyeCloseIcon />}
              </span>
            </div>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="checkbox-input"
                disabled={loading}
              />
              <span className="checkbox-text">Remember me</span>
            </label>
          </div>

          <button type="submit" className="form-button" disabled={loading}>
            {loading ? (
              <ClipLoader size={20} color="#ffffff" />
            ) : (
              <span>Sign In</span>
            )}
          </button>

          <div className="form-footer">
            <p className="signup-link">
              Don't have an account? <a href="/signup">Sign up here</a>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
