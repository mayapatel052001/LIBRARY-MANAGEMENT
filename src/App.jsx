// import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import IssueBook from "./pages/IssueBook";
import PendingBooks from "./pages/PendingBooks";
import ReturnBook from "./pages/ReturnBook";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Students />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/books" element={<Books />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/issue-book" element={<IssueBook />} />
        <Route path="/pending-books" element={<PendingBooks />} />
        <Route path="/return-book" element={<ReturnBook />} />
      </Routes>
      
     < Footer/>
    </>
  );
};

export default App;

// import React from 'react'
// import Students from './pages/Students'

// const App = () => {
//   return (
//     <div>
//       <Students/>
//     </div>
//   )
// }

// export default App
