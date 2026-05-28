// src/api/api.js

import axios from "axios";

const api = axios.create({
  baseURL: "https://prisma-learningapp-2.onrender.com/api", // backend url
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;