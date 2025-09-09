// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // 👈 backend port
});

// Function to create a short URL
export const createShortUrl = (payload) => api.post("/shorturls", payload);

export default api;
