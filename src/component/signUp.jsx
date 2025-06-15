import React, { useState, useEffect,useContext } from "react";
import "../css/signUp.css";
import logo from "../../src/assets/images/mtuLogoImage.jpeg";
import { EyeOpenIcon, EyeCloseIcon } from "../../src/svg.jsx";
import { toast, ToastContainer } from "react-toastify";
import { signUpFunction } from "../../backendOperation.js";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";

export default function SignUp() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const { fullName, email, phone, password, confirmPassword } = formData;
    const isValid =
      fullName.trim() &&
      email.trim() &&
      phone.trim().length >= 10 &&
      password &&
      confirmPassword &&
      password === confirmPassword;
    setIsFormValid(isValid);
  }, [formData]);

  const handleChange = (e) => {
    if (loading) return;
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const togglePasswordVisibility = () => {
    if (!loading) setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    if (!loading) setShowConfirmPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) {
      toast.error("Please fill all fields correctly.");
      return;
    }

    setLoading(true);
    try {
      const response = await signUpFunction(formData);
      if (response?.success) {
        toast.success(response?.message || "User Registered Successfully");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        toast.error(
          response?.response?.data?.message ||
            response?.message ||
            "Unknown error"
        );
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="body">
      <ToastContainer />
      <div className="page-container">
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
            <h2 className="form-title">Create Your Account</h2>
            <p className="form-subtitle">Join our community today</p>
          </div>

          <div className="form-body">
            {[
              { label: "Full Name", name: "fullName", type: "text", placeholder: "Enter your full name" },
              { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email address" },
              { label: "Phone Number", name: "phone", type: "tel", placeholder: "Enter your phone number" },
            ].map(({ label, name, type, placeholder }) => (
              <div className="input-group" key={name}>
                <label className="form-label">{label}</label>
                <input
                  className="form-input"
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  required
                  disabled={loading}
                />
              </div>
            ))}

            <div className="input-group">
              <label className="form-label">Password</label>
              <div className="password-field">
                <input
                  className="form-input"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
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

            <div className="input-group">
              <label className="form-label">Confirm Password</label>
              <div className="password-field">
                <input
                  className="form-input"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  disabled={loading}
                />
                <span
                  className="toggle-visibility"
                  onClick={toggleConfirmPasswordVisibility}
                >
                  {showConfirmPassword ? <EyeOpenIcon /> : <EyeCloseIcon />}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="form-button"
              disabled={!isFormValid || loading}
            >
              {loading ? <ClipLoader size={20} color="#ffffff" /> : <span>Create Account</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
