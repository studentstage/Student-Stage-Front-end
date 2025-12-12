import apiClient from "./index"; // Import the client from the same folder

export const fetchPosts = () => {
  // We are assuming the endpoint is /posts. You can change this if needed.
  return apiClient.get("/posts");
};
