 import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4001", // your backend URL
  withCredentials: true,            // send cookies along with requests
});

// Add token automatically from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
