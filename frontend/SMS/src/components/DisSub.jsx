//its display the submitted assignment by user its display only admin dashboard
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../Context/AuthContext.jsx";

const DisplaySubmittedAssign = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${import.meta.env.VITE_HOST_URL}/submissions`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setSubmissions(response.data);
      } catch (error) {
        console.error("Error fetching submissions:", error);
      }
    };

    if (user?.role === "admin") {
      fetchSubmissions();
    }
  }, [user]);

  return (
    <div>
      <p className="text-2xl text-center mb-6 pt-4 text-gray-800 bg-gradient-to-br">
        Submitted Assignments
      </p>
      {submissions.length === 0 ? (
        <p>No submissions yet.</p>
      ) : (
        <ul>
          {submissions.map((submission) => (
            <li
              key={submission._id}
              className="mb-4 border rounded  shadow-gray-500 shadow-sm p-4 hover:shadow-md transition-shadow  bg-gradient-to-br from-blue-100 to-blue-200"
            >
              <p>
                <strong>Assignment:</strong> {submission.assignment?.title}
              </p>
              <p>
                <strong>Student:</strong> {submission.student.name}
              </p>
              <p>
                <strong>Standard:</strong> {submission.student.standard}
              </p>
              <p>
                <strong>Description:</strong> {submission.description}
              </p>
              <p>
                <strong>Submitted At:</strong>{" "}
                {new Date(submission.submittedAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DisplaySubmittedAssign;
