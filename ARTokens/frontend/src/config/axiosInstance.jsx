import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:3000/",
  withCredentials: true,
});

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     let originalReq = error.config;

//     if (error.response.status === 401 && !originalReq.retry) {
//       originalReq.retry = true;

//       try {
//         await axiosInstance.get("/api/auth/get-accessToken");
//         return axiosInstance(originalReq);
//       } catch (error) {
//         window.location.href = "/";
//         return Promise.reject(error);
//       }
//     }
//   }
// );

axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // Only attempt refresh for 401 errors on getme endpoint and if not already retried
    if (
      error.response?.status === 401 &&
      !originalRequest.retry &&
      originalRequest.url !== "/api/auth/me"
    ) {
      originalRequest.retry = true;

      try {
        // Check if refresh token exists before attempting refresh
        const refreshToken = document.cookie.includes('refreshToken');

        if (!refreshToken) {
          // No refresh token exists, don't attempt refresh to avoid loop
          return Promise.reject(error);
        }

        await axiosInstance.get("/api/auth/generateAccessToken");
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        window.location.href = "/";
        // Reject error instead of redirect - let component handle navigation
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
