// src/pages/AddStudent.jsx

import React, { useState } from "react";
import { addStudent } from "../Api/Api";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("FORM DATA:", formData);

    try {
      setLoading(true);

      // Convert age into number
      const payload = {
        ...formData,
        age: Number(formData.age),
      };

      console.log("PAYLOAD:", payload);

      // API Call
      const res = await addStudent(payload);

      console.log("SUCCESS RESPONSE:", res.data);

      alert("Student Added Successfully");

      // Redirect
      navigate("/");
    } catch (error) {
      console.log("FULL ERROR:", error);

      console.log("ERROR RESPONSE:", error.response);

      console.log("ERROR DATA:", error.response?.data);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex items-center justify-center px-6 py-10">
      
      {/* Main Container */}
      <div className="w-full max-w-6xl bg-white rounded-[32px] shadow-2xl overflow-hidden grid lg:grid-cols-2">
        
        {/* Left Side */}
        <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-12 flex flex-col justify-between">
          
          {/* Background Effect */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_white,_transparent_40%)]"></div>

          <div className="relative z-10">
            
            {/* Badge */}
            <span className="inline-block bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm tracking-wide">
              Student Dashboard
            </span>

            {/* Heading */}
            <h1 className="text-5xl font-bold leading-tight mt-8">
              Add New <br /> Student
            </h1>

            <p className="mt-6 text-slate-300 leading-8 text-lg">
              Create and manage student records with a clean and
              modern management system.
            </p>

            {/* Feature Cards */}
            <div className="mt-12 space-y-5">
              
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                <h3 className="font-semibold text-lg">
                  📚 Easy Management
                </h3>

                <p className="text-slate-300 text-sm mt-2">
                  Organize all students details efficiently.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                <h3 className="font-semibold text-lg">
                  🔒 Secure System
                </h3>

                <p className="text-slate-300 text-sm mt-2">
                  Safe and reliable student information storage.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="relative z-10 text-sm text-slate-400 mt-10">
            © 2026 Student Management System
          </p>
        </div>

        {/* Right Side */}
        <div className="p-10 lg:p-14">
          
          {/* Heading */}
          <div className="mb-10">
            
            <h2 className="text-4xl font-bold text-slate-800">
              Student Details
            </h2>

            <p className="text-slate-500 mt-3 text-lg">
              Fill all required information below
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-7">
            
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition"
                required
              />
            </div>

            {/* Age + Course */}
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Age */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Age
                </label>

                <input
                  type="number"
                  name="age"
                  placeholder="Enter age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition"
                  required
                />
              </div>

              {/* Course */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Course
                </label>

                <input
                  type="text"
                  name="course"
                  placeholder="Enter course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-slate-900 transition"
                  required
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-5 pt-4">
              
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-semibold text-lg transition duration-300 shadow-lg disabled:opacity-70"
              >
                {loading ? "Adding Student..." : "Add Student"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex-1 border border-slate-300 hover:bg-slate-100 text-slate-700 py-4 rounded-2xl font-semibold text-lg transition duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddStudent;