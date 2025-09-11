// import React from 'react'
// import axios from "axios"
// import { useAuth } from '../Context/AuthContext'
// import { useState } from 'react'
// import { useEffect } from 'react'

// function AllUser() {

//     const [arr, setarr] = useState("")
    
//     const getCall = async (req, res) => {
//         try {
//             const token = localStorage.getItem('token')
//             const response = await axios.get(
//               `${import.meta.env.VITE_HOST_URL}/api/students`,
//               {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                 },
//               }
//             );
//             setarr(response)
//         } catch (error) {
//             console.log("Error while fetching the all students")
//         }
//     }

//     useEffect(() => {
//         getCall()
//     },[])



//   return (
//       <div>
//           <h1>Students List</h1>
//           {Object.entries(arr).map(([standard, studentList]) => (
//               <div>
//                   <h2>{standard}</h2>
//                   <ul>
//                       {studentList.map((student) => (
//                           <li key={student._id}>
//                               <span>{ student.name}</span>
//                               <span>{ student.email}</span>
//                           </li>
//                       ))}
//                   </ul>
//               </div>
//           ))}
//     </div>
//   )
// }

// export default AllUser

import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [students, setStudents] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch all students grouped by standard
  const getStudents = async () => {
    try {
      const token = localStorage.getItem("token"); // Admin token
      const response = await axios.get(
        "http://localhost:5000/api/students", // backend route to get students
        {
          headers: {
            Authorization: `Bearer ${token}`, // Pass token for auth
          },
        }
      );
      setStudents(response.data); // Save students object in state
    } catch (error) {
      console.error("Error fetching students:", error.message);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  useEffect(() => {
    getStudents(); // Call when component mounts
  }, []);

  if (loading) return <p className="text-center mt-10">Loading students...</p>;

    return (
      <div>
        <h1 className="text-2xl text-center mb-6 pt-4 text-gray-800">
          Students by Standard
        </h1>
        <div className="max-w-6xl mx-auto mt-10 p-4 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.keys(students).length === 0 ? (
            <p className="text-center text-gray-600">No students found.</p>
          ) : (
            Object.entries(students).map(([standard, studentList]) => (
              <div
                key={standard}
                className="bg-gradient-to-br from-blue-100 to-blue-300 rounded-xl shadow-lg p-6 hover:scale-105 transform transition-all duration-300"
              >
                <h2 className="text-2xl font-bold text-blue-800 mb-4 text-center">
                  {standard}
                </h2>
                <div className="space-y-3 ">
                  {studentList.map((student) => (
                    <div
                      key={student._id}
                      className="bg-gradient-to-br from-blue-100 to-gray-100  rounded-lg p-4 shadow-sm flex justify-between items-center hover:shadow-md transition-shadow"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {student.name}
                        </p>
                        <p className="text-gray-500 text-sm">{student.email}</p>
                      </div>
                      <span className="text-blue-500 font-medium">
                        {standard}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
};

export default AdminDashboard;
