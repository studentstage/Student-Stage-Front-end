import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Reads from your .env file
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
