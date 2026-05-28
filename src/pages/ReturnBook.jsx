import React, { useState } from "react";
import { returnBook } from "../Api/Api";

const ReturnBook = () => {
  const [issueId, setIssueId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReturn = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await returnBook(Number(issueId));

      console.log(res);

      alert("Book Returned Successfully 🎉");

      setIssueId("");

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      {/* CARD */}
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10">

        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Return Book
        </h1>

        <p className="text-slate-500 mb-8">
          Enter Issue ID to return book
        </p>

        <form onSubmit={handleReturn} className="space-y-6">

          {/* ISSUE ID */}
          <div>
            <label className="text-sm font-semibold text-slate-700">
              Issue ID
            </label>

            <input
              type="number"
              value={issueId}
              onChange={(e) => setIssueId(e.target.value)}
              placeholder="Enter issue id (e.g. 8)"
              className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-slate-900 outline-none"
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Returning..." : "Return Book"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default ReturnBook;