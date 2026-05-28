// src/pages/Students.jsx

import React, { useEffect, useState } from "react";
import { getStudents } from "../Api/Api";
import { useNavigate } from "react-router-dom";

const Students = () => {
  const navigate=useNavigate()
  const [students, setStudents] = useState([]);

  // Fetch Students
  const fetchStudents = async () => {
    try {
      const res = await getStudents();

      console.log("Students Data:", res.data);

      setStudents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Students
          </h1>

          <p className="text-slate-500 mt-1">
            Manage all students records
          </p>
        </div>

        <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl shadow-lg transition duration-300" 
        onClick={()=>navigate("/add-student")}>
          + Add Student
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-slate-50">
          
          <h2 className="text-xl font-semibold text-slate-700">
            Students List
          </h2>

          <input
            type="text"
            placeholder="Search student..."
            className="border border-slate-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          
          <table className="w-full text-sm text-left">
            
            {/* Table Head */}
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Student</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Age</th>
                <th className="px-6 py-4 font-semibold">Course</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {students.map((item, index) => (
                <tr
                  key={item.id}
                  className={`transition hover:bg-slate-50 ${
                    index !== students.length - 1
                      ? "border-b border-slate-200"
                      : ""
                  }`}
                >
                  
                  {/* ID */}
                  <td className="px-6 py-5 font-medium text-slate-700">
                    #{item.id}
                  </td>

                  {/* Student */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      
                      {/* Avatar */}
                      <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold text-lg">
                        {item.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {item.name}
                        </h3>

                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-6 py-5 text-slate-600">
                    {item.email}
                  </td>

                  {/* Age */}
                  <td className="px-6 py-5 text-slate-700">
                    {item.age} Years
                  </td>

                  {/* Course */}
                  <td className="px-6 py-5">
                    <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium border border-slate-200">
                      {item.course}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {students.length === 0 && (
            <div className="py-16 text-center">
              <h2 className="text-2xl font-semibold text-slate-700">
                No Students Found
              </h2>

              <p className="text-slate-500 mt-2">
                Students data will appear here
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;