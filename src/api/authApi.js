import apiClient from "./index";

// Make sure the endpoint '/auth/login/' matches what the backend provides
export const login = (credentials) => {
  return apiClient.post("/auth/login/", credentials);
};

export const register = (userData) => {
  return apiClient.post("/auth/register/", userData);
};

export const fetchCurrentUser = () => {
  return apiClient.get("/auth/user/"); // An endpoint to get user details from a token
};
