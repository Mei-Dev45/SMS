import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../Context/AuthContext.jsx";
import DisplayAssign from "./DisplayAssign.jsx";

const CreateAssignment = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    standard: "",
    dueDate: "",
  });

  const { user } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_HOST_URL}/api/assignments`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
        DisplayAssign()
      console.log("Assignment created:", response.data);
      setFormData({ title: "", description: "", standard: "", dueDate: "" });
    } catch (error) {
      console.error("Error creating assignment:", error);
    }
  };

  if (user.role !== "admin") {
    return <p>Only admins can create assignments.</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow  shadow-gray-500 bg-gradient-to-br from-blue-50 to-blue-200">
      <h2 className="text-2xl text-center mb-6 pt-4 text-gray-800">
        Create Assignment
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            name="title"
            placeholder="Enter title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            placeholder="Enter description"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="4"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Standard
          </label>
          <input
            name="standard"
            placeholder="Enter standard"
            value={formData.standard}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <input
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400  text-gray-700"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Assignment
        </button>
      </form>
    </div>
  );
};

export default CreateAssignment;
