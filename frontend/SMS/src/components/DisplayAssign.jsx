import React, { useState, useEffect } from "react";
import axios from "axios";

function DisplayAssign() {
  const [assignments, setAssignments] = useState([]);

  // Fetch all assignments
  const getAllAssignments = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${import.meta.env.VITE_HOST_URL}/api/assignments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAssignments(response.data);
    } catch (error) {
      console.log("Error fetching assignments:", error.message);
    }
  };

  useEffect(() => {
    getAllAssignments();
  }, []);

  //delete the assignment

  const deleteAssign = async (assignmentId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `${import.meta.env.VITE_HOST_URL}/api/assignments/${assignmentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAssignments((prev) => prev.filter((a) => a._id !== assignmentId));
    } catch (error) {
      console.log(`error occur when delete`,error.message);
      
    }
  };




  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl text-center mb-6 pt-4 text-gray-800">
        All Assignments
      </h2>

      {assignments.length === 0 ? (
        <p className="text-center text-gray-500">No assignments available.</p>
      ) : (
        <div className="space-y-4  shadow-red-500">
          {assignments.map((assignment) => (
            <li
              key={assignment._id}
              className="border rounded shadow-sm p-4 hover:shadow-md transition-shadow bg-gradient-to-br from-blue-100 to-blue-200  shadow-gray-500"
            >
              <h3 className="text-xl font-semibold">{assignment.title}</h3>
              <p className="text-gray-600 mt-2">
                Description: {assignment.description}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Standard: {assignment.standard}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Due Date: {new Date(assignment.dueDate).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Created by: {assignment.createdBy?.name || "Unknown"} (
                {assignment.createdBy?.email || "No Email"})
              </p>
              <div className="flex justify-end ">
                <button
                  onClick={() => deleteAssign(assignment._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-3 p-2 cursor-pointer shadow-red-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </div>
      )}
    </div>
  );
}

export default DisplayAssign;
