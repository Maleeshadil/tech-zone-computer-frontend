import axios from 'axios';
import { clearAccessToken, getAccessToken, setAccessToken } from './tokenStore';

// Create an Axios instance with the base URL and credentials included
const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true,
  
});

// Add a request interceptor to include the access token in the headers
api.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
})

//Beginner Level → Just Refresh Token (Simple Approach)

// const fetchProtected = async () => {
//   try {
//     const res = await api.get("/protected", {
//       headers: {
//         Authorization: `Bearer ${getAccessToken()}`,
//       },
//     });
//     console.log(res.data);
//   } catch (err) {
//     //❗ manually handle refresh
//     if (err.response?.status === 401) {
//       const refreshRes = await api.get("/auth/refresh");
//       setAccessToken(refreshRes.data.accessToken);

//       // retry request manually
//       const retryRes = await api.get("/protected", {
//         headers: {
//           Authorization: `Bearer ${getAccessToken()}`,
//         },
//       });

//       console.log(retryRes.data);
//     }
//   }
// };

//Intermediate Level → Axios Interceptor Only

// Add a response interceptor to handle refreshing the access token on 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is a 401 and we haven't already tried to refresh the token
      if(error.response && error.response.status ===401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
              const refreshResponse = await api.post("/auth/refresh-token");
              const newAccessToken = refreshResponse.data.accessToken;
              // Update the access token in the token store
              setAccessToken(newAccessToken);
              // Update the original request with the new access token
              originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
              // Retry the original request
              return api(originalRequest);
          } catch (error) {
              clearAccessToken();
              return Promise.reject(error);
            
          }

      }
      return Promise.reject(error);
  }
);

// Export the Axios instance for use in the application

// Variables to manage token refreshing state and queue
// let isRefreshing = false;
// let failedQueue = [];

// const processQueue = (error, token = null) => {
//   failedQueue.forEach((prom) => {
//     if (error) prom.reject(error);
//     else prom.resolve(token);
//   });
//   failedQueue = [];
// };

// api.interceptors.response.use(response => response, async error => {
//     const originalRequest = error.config;

//     if (error.response && error.response.status === 401 && !originalRequest._retry) {
//         if (isRefreshing) {
//             return new Promise(function (resolve, reject) {
//                 failedQueue.push({ resolve, reject });
//             }).then(token => {
//                 originalRequest.headers['Authorization'] = 'Bearer ' + token;
//                 return api(originalRequest);
//             }).catch(err => {
//                 return Promise.reject(err);
//             });
//         }

//         originalRequest._retry = true;
//         isRefreshing = true;

//         try {
//           const res = await api.get("/auth/refresh"); // sends cookie automatically
//           const { accessToken } = res.data;
//           setAccessToken(accessToken); // store in memory
//           api.defaults.headers.common["Authorization"] =
//             "Bearer " + accessToken;
//           processQueue(null, accessToken);
//           return api(originalRequest);
//         } catch (err) {
//           processQueue(err, null);
//           return Promise.reject(err);
//         } finally {
//           isRefreshing = false;
//         }
//     }

//     return Promise.reject(error);


// }
// );
export default api;

