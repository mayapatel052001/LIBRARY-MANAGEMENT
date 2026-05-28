import React, { useState } from "react";
import { addBook } from "../Api/Api";
import { useNavigate } from "react-router-dom";
import { BookPlus, ArrowLeft } from "lucide-react";

const AddBook = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    quantity: "",
  });

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        quantity: Number(formData.quantity),
      };

      await addBook(payload);

      alert("Book Added Successfully 🎉");

      navigate("/books");

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
      
      {/* MAIN CARD */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        
        {/* LEFT SIDE */}
        <div className="bg-slate-950 text-white p-10 flex flex-col justify-between">
          
          <div>
            <div className="flex items-center gap-3">
              <BookPlus size={30} />
              <h1 className="text-3xl font-bold">Add New Book</h1>
            </div>

            <p className="text-slate-400 mt-4 leading-7">
              Manage your library smartly by adding new books into system.
            </p>

            {/* INFO CARDS */}
            <div className="mt-10 space-y-4">
              
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                📚 Organize all books easily
              </div>

              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                ⚡ Fast & modern system
              </div>

              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                🔐 Secure data handling
              </div>
            </div>
          </div>

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate("/books")}
            className="flex items-center gap-2 text-slate-300 hover:text-white mt-10"
          >
            <ArrowLeft size={18} />
            Back to Books
          </button>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-10">
          
          <h2 className="text-3xl font-bold text-slate-800 mb-8">
            Book Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* TITLE */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Book Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter book title"
                className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-slate-900 outline-none"
                required
              />
            </div>

            {/* AUTHOR */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Author Name
              </label>

              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="Enter author name"
                className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-slate-900 outline-none"
                required
              />
            </div>

            {/* QUANTITY */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Quantity
              </label>

              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                className="w-full mt-2 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-slate-900 outline-none"
                required
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-semibold transition"
            >
              {loading ? "Adding Book..." : "Add Book"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBook;