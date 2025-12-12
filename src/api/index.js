import axios from "axios";

// Create an axios instance with default configuration
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Reads from your .env file
  headers: {
    "Content-Type": "application/json",
  },
});

// --- INTERCEPTORS ---
// These are functions that run for EVERY request or response.

// Request Interceptor: Automatically attach the auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      // The format 'Bearer ${token}' is standard. Confirm with your backend dev if it's different.
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle common errors globally
apiClient.interceptors.response.use(
  (response) => response, // Just return the response if it's successful
  (error) => {
    // If the server responds with a 401 Unauthorized error
    if (error.response && error.response.status === 401) {
      console.error("Unauthorized! Logging out.");
      localStorage.removeItem("token"); // Clear the invalid token
      window.location.href = "/login"; // Redirect user to the login page
    }
    return Promise.reject(error);
  }
);

export default apiClient;
