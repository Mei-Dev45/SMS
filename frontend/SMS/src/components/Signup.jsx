// src/components/Signup.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
    standard: "",
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    if (formData.role === "student" && !formData.standard) {
      setError("Please select a standard");
      setLoading(false);
      return;
    }

    try {
      const signupData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        ...(formData.role === "student" && { standard: formData.standard }),
      };

      const response = await axios.post(
        `${import.meta.env.VITE_HOST_URL}/api/auth/signup`,
        signupData
      );

      setSuccessMessage(
        "Account created successfully! Redirecting to login..."
      );

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login", {
          state: {
            message:
              "Account created successfully! Please login with your credentials.",
            email: formData.email,
          },
        });
      }, 2000);
    } catch (error) {
      setError(
        error.response?.data?.error || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="flex items-center gap-3 ml-6 mt-6 text-xl font-extrabold text-gray-700">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 animate-gradient-x">
          School Management System
        </span>
      </h1>

      <div className="flex items-center justify-center h-screen p-6">
        <div
          style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}
          className="  border-gray-900 rounded shadow-sm  hover:shadow-md transition-shadow bg-gradient-to-br from-gray-100 to-blue-200  shadow-gray-400 p-4 w-full"
        >
          <h2 className="font-bold text-gray-800 text-2xl text-center pb-7 pt-3 ">
            SignUp
          </h2>

          {error && (
            <div
              style={{
                color: "red",
                backgroundColor: "#ffe6e6",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "4px",
                border: "1px solid #ff9999",
              }}
            >
              {error}
            </div>
          )}

          {successMessage && (
            <div
              style={{
                color: "green",
                backgroundColor: "#e6ffe6",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "4px",
                border: "1px solid #99ff99",
              }}
            >
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  fontSize: "16px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  fontSize: "16px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
              <p
                style={{
                  width: "",
                  padding: "5px",
                  fontSize: "14px",
                  
                  borderRadius: "4px",
                  
                }}
                className="text-gray-500 mt-2"
              >
                Example : xyz123@gmail.com
              </p>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  fontSize: "16px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              >
                <option value="student">Student</option>
                {/* <option value="teacher">Teacher</option> */}
                {/* <option value="admin">Admin</option> */}
              </select>
            </div>

            {formData.role === "student" && (
              <div style={{ marginBottom: "15px" }}>
                <select
                  name="standard"
                  value={formData.standard}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    fontSize: "16px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                >
                  <option value="">Select Standard</option>
                  <option value="1">Class 1</option>
                  <option value="2">Class 2</option>
                  <option value="3">Class 3</option>
                  <option value="4">Class 4</option>
                  <option value="5">Class 5</option>
                  <option value="6">Class 6</option>
                  <option value="7">Class 7</option>
                  <option value="8">Class 8</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
                </select>
              </div>
            )}

            <div style={{ marginBottom: "15px" }}>
              <input
                type="password"
                name="password"
                placeholder="Password (min 6 characters)"
                value={formData.password}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  fontSize: "16px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  fontSize: "16px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "16px",
                backgroundColor: loading ? "#ccc" : "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "20px" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
