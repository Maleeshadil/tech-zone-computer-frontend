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

// Variables to manage token refreshing state and queue
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(response => response, async error => {
    const originalRequest = error.config;

    // Don't retry refresh for the refresh-token endpoint itself (prevents infinite loop)
    const isRefreshRequest = originalRequest.url?.includes("/auth/refresh-token");

    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry &&
      !isRefreshRequest
    ) {
        if (isRefreshing) {
            return new Promise(function (resolve, reject) {
                failedQueue.push({ resolve, reject });
            }).then(token => {
                originalRequest.headers['Authorization'] = 'Bearer ' + token;
                return api(originalRequest);
            }).catch(err => {
                return Promise.reject(err);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const res = await api.get("/auth/refresh-token"); // sends cookie automatically
          const { accessToken } = res.data.data;
          setAccessToken(accessToken); // store in memory
          api.defaults.headers.common["Authorization"] =
            "Bearer " + accessToken;
          processQueue(null, accessToken);
          return api(originalRequest);
        } catch (err) {
          clearAccessToken();
          processQueue(err, null);
          return Promise.reject(err);
        } finally {
          isRefreshing = false;
        }
    }

    return Promise.reject(error);
});

export default api;
