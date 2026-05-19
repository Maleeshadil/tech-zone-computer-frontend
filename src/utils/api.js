import axios from "axios";
import { clearAccessToken, getAccessToken, setAccessToken } from "./tokenStore";

// Create an Axios instance with the base URL and credentials included
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});

// Add a request interceptor to include the access token in the headers
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// Add a response interceptor to handle refreshing the access token on 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is a 401 and we haven't already tried to refresh the token
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await api.get("/auth/refresh-token");
        const newAccessToken = refreshResponse.data.data.accessToken;
        // Update the access token in the token store
        setAccessToken(newAccessToken);
        // Update the original request with the new access token
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        // Retry the original request
        return api(originalRequest);
      } catch (error) {
        clearAccessToken();
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
