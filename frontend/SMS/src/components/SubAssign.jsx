import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../Context/AuthContext.jsx";

const SubAssign = ({ assignmentId }) => {
  const { user } = useAuth();
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!assignmentId) {
      setMessage("Assignment ID is missing.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_HOST_URL}/submissions/submit/${assignmentId}`,
        { description },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Assignment submitted successfully!");
      setDescription("");
    } catch (error) {
      console.error("Error submitting assignment:", error);
      setMessage(error.response?.data?.error || "Failed to submit assignment.");
    }
  };

  return (
    <div className="mt-4">
      <h4 className="text-lg font-semibold mb-4">Submit Assignment</h4>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Enter your description or work here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2 border border-gray-300 rounded mb-4 w-full"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
      {message && <p className="mt-3 text-green-600">{message}</p>}
    </div>
  );
};

export default SubAssign;
