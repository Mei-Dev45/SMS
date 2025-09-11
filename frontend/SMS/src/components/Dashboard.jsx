// src/components/Dashboard.js
// import React from "react";
import { useAuth } from "../Context/AuthContext.jsx";
import AdminSignup from "./AdminSignup.jsx";
import AdminDashboard from "./AllUser.jsx";
import Assignment from "./Assignment.jsx";
import CreateAssignment from "./CreateAssignment.jsx";
import DisplayAssign from "./DisplayAssign.jsx";
import DisplaySubmittedAssign from "./DisSub.jsx";
const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    // The AuthContext should handle navigation to login
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case "student":
        return "Student";
      case "admin":
        return "Administrator";
      default:
        return role;
    }
  };

  return (
    <div>
      <h1 className="flex items-center gap-3 ml-6 mt-6 text-xl font-extrabold text-gray-700">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 animate-gradient-x">
          School Management System
        </span>
      </h1>

      <div style={{ maxWidth: "800px", margin: "20px auto", padding: "20px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
            padding: "20px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #e9ecef",
          }}
        >
          <div>
            <div className="text-xl">
              Welcome,
              <span className="text-2xl text-blue-900 font-medium ">
                {" "}
                {user?.name}{" "}
              </span>
            </div>
            <p style={{ margin: "5px 0 0 0", color: "#666" }}>
              {getRoleDisplayName(user?.role)}
              {user?.standard && ` - Class ${user.standard}`}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2  rounded hover:bg-red-600 mt-3 p-2 cursor-pointer shadow-red-500"
          >
            Logout
          </button>
        </div>

        {/* User Info Card */}
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            border: "1px solid #e9ecef",
            marginBottom: "20px",
          }}
          className="bg-gradient-to-br from-blue-50 to-blue-100"
        >
          <h3 className="text-xl font-bold pb-3  text-gray-600">
            Account Information
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "10px 20px",
            }}
          >
            <strong>Name:</strong>
            <span>{user?.name}</span>

            <strong>Email:</strong>
            <span>{user?.email}</span>

            <strong>Role:</strong>
            <span>{getRoleDisplayName(user?.role)}</span>

            {user?.standard && (
              <>
                <strong>Class:</strong>
                <span>Class {user.standard}</span>
              </>
            )}

            <strong>User ID:</strong>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "15px",
                fontWeight: "3px",
              }}
            >
              {user?.id}
            </span>
          </div>
        </div>

        {/* Role-specific content */}
        {user?.role === "student" && (
          <div
            style={{
              backgroundColor: "#e3f2fd",
              padding: "20px",
              borderRadius: "8px",
              border: "1px solid #bbdefb",
            }}
          >
            <h3 className="text-2xl font-bold mb-6 text-center text-green-600">
              Student Dashboard
            </h3>
            <p>Welcome to your student portal! Here you Assignment:</p>
            <ul>
              <Assignment />
            </ul>
          </div>
        )}

        {user?.role === "admin" && (
          <div
            style={{
              backgroundColor: "#e8f5e8",
              padding: "20px",
              borderRadius: "8px",
              border: "1px solid #c8e6c9",
            }}
          >
            <h1 className="text-2xl font-bold mb-6 text-center text-green-600">
              Admin Dashboard
            </h1>
            {/* <p className="text-blue-500 text-center">
            {" "}
            Welcome to your teacher portal!{" "}
          </p> */}
            <ul>
              <AdminDashboard />
              <CreateAssignment />
              {/* <li>Grade student work</li>
            <li>Track student progress</li> */}
              <DisplayAssign />
              <DisplaySubmittedAssign />
              <AdminSignup />
            </ul>
          </div>
        )}

        {/* {user?.role === "admin" && (
        <div
        style={{
          backgroundColor: "#fff3e0",
          padding: "20px",
          borderRadius: "8px",
          border: "1px solid #ffcc02",
          }}
          >
          <h3 style={{ marginTop: 0, color: "#ef6c00" }}>Admin Dashboard</h3>
          <p>Welcome to the admin panel! Here you can:</p>
          <ul>
          <li>Manage users</li>
          <li>View system analytics</li>
          <li>Configure system settings</li>
          <li>Monitor application performance</li>
          </ul>
          </div>
          )} */}
      </div>
    </div>
  );
};

export default Dashboard;
