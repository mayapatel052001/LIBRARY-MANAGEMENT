import React, { useEffect, useState } from "react";
import {
  getPendingBooks,
  returnBook,
} from "../Api/Api";

const PendingBooks = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState(null);
  const [search, setSearch] = useState("");

  // FETCH DATA
  const fetchPendingBooks = async () => {
    try {
      setLoading(true);

      const res = await getPendingBooks();

      console.log("Pending Books:", res);

      // ONLY PENDING BOOKS
      const pendingOnly = res.data.filter(
        (item) => item.isReturned === false
      );

      setIssues(pendingOnly);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingBooks();
  }, []);

  // RETURN BOOK
  const handleReturnBook = async (issueId) => {
    try {
      setReturningId(issueId);

      const res = await returnBook(issueId);

      console.log(res);

      alert("Book Returned Successfully 🎉");

      // REMOVE RETURNED BOOK FROM UI
      setIssues((prev) =>
        prev.filter((item) => item.id !== issueId)
      );

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setReturningId(null);
    }
  };

  // SEARCH FILTER
  const filteredData = issues.filter(
    (item) =>
      item.student.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.book.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Pending Books
          </h1>

          <p className="text-slate-500 mt-2">
            Total Pending: {filteredData.length}
          </p>
        </div>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search student or book..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-300 rounded-xl px-4 py-3 w-full md:w-80 outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>

      {/* CARD */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

        {loading ? (
          <div className="p-12 text-center text-slate-500 text-lg">
            Loading pending books...
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left">

              {/* TABLE HEAD */}
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-6 py-5">Issue ID</th>
                  <th className="px-6 py-5">Student</th>
                  <th className="px-6 py-5">Book</th>
                  <th className="px-6 py-5">Issue Date</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5 text-center">
                    Action
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>

                {filteredData.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 hover:bg-slate-50 transition"
                  >

                    {/* ISSUE ID */}
                    <td className="px-6 py-5 font-semibold text-slate-700">
                      #{item.id}
                    </td>

                    {/* STUDENT */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">

                        {/* AVATAR */}
                        <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">
                          {item.student.name.charAt(0)}
                        </div>

                        <div>
                          <h3 className="font-semibold text-slate-800">
                            {item.student.name}
                          </h3>

                          <p className="text-xs text-slate-500">
                            {item.student.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* BOOK */}
                    <td className="px-6 py-5">
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {item.book.title}
                        </h3>

                        <p className="text-xs text-slate-500">
                          {item.book.author}
                        </p>
                      </div>
                    </td>

                    {/* ISSUE DATE */}
                    <td className="px-6 py-5 text-slate-600">
                      {new Date(
                        item.issueDate
                      ).toLocaleDateString()}
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-5">
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                        Pending
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-5 text-center">

                      <button
                        onClick={() =>
                          handleReturnBook(item.id)
                        }
                        disabled={
                          returningId === item.id
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-medium transition"
                      >
                        {returningId === item.id
                          ? "Returning..."
                          : "Return"}
                      </button>

                    </td>
                  </tr>
                ))}

              </tbody>
            </table>

            {/* EMPTY STATE */}
            {filteredData.length === 0 && (
              <div className="p-12 text-center">

                <h2 className="text-2xl font-bold text-slate-700">
                  No Pending Books
                </h2>

                <p className="text-slate-500 mt-2">
                  All books have been returned 🎉
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingBooks;