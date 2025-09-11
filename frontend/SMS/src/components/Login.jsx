// src/components/Login.js
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../Context/AuthContext.jsx";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  useEffect(() => {
    // Check if user came from signup with success message
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      // Pre-fill email if provided from signup
      if (location.state.email) {
        setEmail(location.state.email);
      }
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_HOST_URL}/api/auth/login`,
        {
          email,
          password,
        }
      );

      // Login user with token and user data
      login(response.data.token, response.data.user);

      // Navigate to dashboard
      navigate("/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.error ||
          "Login failed. Please check your credentials."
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
            Login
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
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "20px" }}>
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
      
};

export default Login;
