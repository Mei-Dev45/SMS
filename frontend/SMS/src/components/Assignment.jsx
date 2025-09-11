import axios from "axios";
import React, { useEffect, useState } from "react";
import { useAuth } from "../Context/AuthContext.jsx";
import SubAssign from "./SubAssign.jsx";

function Assignment() {
  const { user } = useAuth();
  const [arr, setarr] = useState([]);

  const getAssignment = async (req, res) => {
    const token = localStorage.getItem("token");
    let assign = await axios.get(
      `${import.meta.env.VITE_HOST_URL}/api/assignments`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    let data = assign.data;
    setarr(data);
  };

  useEffect(() => {
    getAssignment();
  }, []);
    
    
    return (
      <div className="max-w-2xl mx-auto mt-6 p-4 rounded-md shadow-sm hover:shadow-lg transition-shadow shadow-gray-600 mb-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Assignments</h2>
        {arr.length === 0 ? (
          <p className="text-center text-gray-500">No assignments available.</p>
        ) : (
          <ul>
            {arr.map((assignment) => (
              <li
                key={assignment._id}
                className="p-4 border   m-4 rounded-xl shadow-lg hover:shadow-2xl   transform transition-all duration-300"
              >
                <h3 className="text-lg font-semibold">{assignment.title}</h3>
                <p className="text-gray-700">
                  Description: {assignment.description}
                </p>
                <p className="text-sm text-gray-500">
                  Standard: {assignment.standard}
                </p>
                <p className="text-sm text-gray-500">
                  Created by: {assignment.createdBy?.name || "Unknown"} (
                  {assignment.createdBy?.email || "N/A"})
                </p>
                <p className="text-sm text-gray-500">
                  Due: {new Date(assignment.dueDate).toLocaleDateString()}
                </p>
                {user?.role === "student" && (
                  <SubAssign assignmentId={assignment._id} />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
}

export default Assignment;
