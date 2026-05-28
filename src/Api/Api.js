import api from "./axiosInstance";

export const getStudents = async () => {
  let res= await api.get("/students/get");
   return res.data
};

export const addStudent = async (data) => {
  return await api.post("/students/create", data);
};

// GET BOOKS
export const getBooks = async () => {
  const res = await api.get("/books/getBooks");

  return res.data;
};      


export const addBook = async (data) => {
  const res = await api.post("/books/create", data);
  return res.data;
};


// PENDING BOOKS
export const getPendingBooks = async () => {
  const res = await api.get("/issues/pendingBooks");
  return res.data;
};



// RETURN BOOK
export const returnBook = async (issueId) => {
  const res = await api.post("/issues/return", {
    issueId
  });

  return res.data;
};


// ISSUE BOOK
export const issueBook = async (data) => {
  const res = await api.post("/issues/issueBook", data);

  return res.data;
};