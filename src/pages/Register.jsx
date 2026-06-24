import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    shareData: false,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;
    const usernamePattern = /^[a-zA-Z0-9]+$/; // alphanumeric, no spaces

    if (!formData.name.trim()) {
      tempErrors.name = "Field is required";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      tempErrors.name = "Name must contain only alphabets.";
    }

    if (!formData.username.trim()) {
      tempErrors.username = "Field is required";
    } else if (!usernamePattern.test(formData.username)) {
      tempErrors.username = "Username must be alphanumeric without spaces.";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Field is required";
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Please input a valid email formatting schema.";
    }

    if (!formData.mobile.trim()) {
      tempErrors.mobile = "Field is required";
    } else if (!phonePattern.test(formData.mobile)) {
      tempErrors.mobile = "Mobile field must encompass exactly 10 digital characters.";
    }

    if (!formData.shareData) {
      tempErrors.shareData = "Check this box if you want to proceed";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmission = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setUser({
        name: formData.name,
        username: formData.username,
        email: formData.email,
        mobile: formData.mobile,
      });
      navigate("/categories");
    }
  };

  return (
    <div className="register-container">
      <div className="register-left">
        <div className="register-left-text">
          Discover new things on Superapp
        </div>
      </div>
      <div className="register-right">
        <div className="form-wrapper">
          <h1 className="brand-header">Super app</h1>
          <h2 className="sub-header">Create your new account</h2>

          <form onSubmit={handleFormSubmission} className="register-form">
            <div className="input-group">
              <input
                type="text"
                placeholder="Name"
                className={`register-input ${errors.name ? "error" : ""}`}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="UserName"
                className={`register-input ${errors.username ? "error" : ""}`}
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                className={`register-input ${errors.email ? "error" : ""}`}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Mobile"
                className={`register-input ${errors.mobile ? "error" : ""}`}
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
              {errors.mobile && <span className="error-text">{errors.mobile}</span>}
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.shareData}
                  onChange={(e) => setFormData({ ...formData, shareData: e.target.checked })}
                />
                <span>Share my registration data with Superapp</span>
              </label>
              {errors.shareData && <span className="error-text">{errors.shareData}</span>}
            </div>

            <button type="submit" className="submit-btn">
              SIGN UP
            </button>
          </form>

          <p className="form-footer-text">
            By clicking on Sign up, you agree to Superapp{" "}
            <a href="#">Terms and Conditions of Use</a>.
            <br />
            <br />
            To learn more about how Superapp collects, uses, shares and protects
            your personal data please read Superapp <a href="#">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
