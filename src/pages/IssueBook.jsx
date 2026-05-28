import React, { useState } from "react";
import { issueBook } from "../Api/Api";

const IssueBook = () => {
  const [formData, setFormData] = useState({
    studentId: "",
    bookId: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        studentId: Number(formData.studentId),
        bookId: Number(formData.bookId),
      };

      const res = await issueBook(payload);

      console.log("Issue Response:", res);

      alert("Book Issued Successfully 🎉");

      // RESET FORM
      setFormData({
        studentId: "",
        bookId: "",
      });

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      {/* MAIN CARD */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="bg-slate-900 text-white p-10 flex flex-col justify-center">

          <h1 className="text-4xl font-bold leading-tight">
            Issue New Book
          </h1>

          <p className="mt-5 text-slate-300 leading-7">
            Assign books to students and manage issued
            records efficiently in your library system.
          </p>

          {/* FEATURES */}
          <div className="mt-10 space-y-4">

            <div className="bg-slate-800 p-5 rounded-2xl">
              <h3 className="text-lg font-semibold">
                Fast Book Issuing
              </h3>

              <p className="text-slate-400 text-sm mt-1">
                Issue books instantly with secure tracking.
              </p>
            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">
              <h3 className="text-lg font-semibold">
                Smart Library System
              </h3>

              <p className="text-slate-400 text-sm mt-1">
                Manage students and books professionally.
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-10">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800">
              Issue Details
            </h2>

            <p className="text-slate-500 mt-2">
              Enter student ID and book ID below
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* STUDENT ID */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Student ID
              </label>

              <input
                type="number"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="Enter student ID"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-900 transition"
                required
              />
            </div>

            {/* BOOK ID */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Book ID
              </label>

              <input
                type="number"
                name="bookId"
                value={formData.bookId}
                onChange={handleChange}
                placeholder="Enter book ID"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-900 transition"
                required
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-semibold transition duration-300"
            >
              {loading ? "Issuing Book..." : "Issue Book"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default IssueBook;