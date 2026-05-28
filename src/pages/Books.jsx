import React, { useEffect, useState } from "react";
import { getBooks } from "../Api/Api";
import { useNavigate } from "react-router-dom";

const Books = () => {
  const navigate=useNavigate()
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH BOOKS
  const fetchBooks = async () => {
    try {
      setLoading(true);

      const res = await getBooks();

      console.log("API RESPONSE:", res);

      // IMPORTANT: data is inside res.data
      setBooks(res.data);

    } catch (error) {
      console.log("ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Books
          </h1>

          <p className="text-slate-500 mt-1">
            Manage all library books
          </p>
        </div>

        <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl shadow-lg"
        onClick={()=>navigate("/add-book")}>
          + Add Book
        </button>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">

        {/* TABLE HEADER */}
        <div className="px-6 py-4 border-b bg-slate-50">
          <h2 className="text-xl font-semibold text-slate-700">
            Books List
          </h2>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading books...
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              
              {/* HEAD */}
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Author</th>
                  <th className="px-6 py-4">Quantity</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {books.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4 font-medium">
                      #{item.id}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {item.title}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {item.author}
                    </td>

                    <td className="px-6 py-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {item.quantity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* EMPTY STATE */}
        {!loading && books.length === 0 && (
          <div className="p-10 text-center text-slate-500">
            No books found
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;