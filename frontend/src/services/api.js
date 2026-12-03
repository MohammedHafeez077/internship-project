import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || (process.env.NODE_ENV === "development" ? "http://localhost:5000/api" : null)
});

api.interceptors.request.use((config) => {
  if (!config.baseURL) return Promise.reject(new Error("Backend unavailable: configure REACT_APP_API_URL to use live services."));
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
