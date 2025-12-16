import axios, { AxiosInstance } from "axios";

const http: AxiosInstance = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor للأخطاء
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unexpected error";
    return Promise.reject(new Error(message));
  }
);

export default http;
