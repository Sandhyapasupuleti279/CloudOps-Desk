import axios from "axios";

const api = axios.create({
  baseURL: "https://cloudops-desk-backend.onrender.com/api",
});

export default api;