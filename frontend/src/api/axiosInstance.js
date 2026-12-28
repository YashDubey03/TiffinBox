
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

// Automatically handle JSON and FormData requests
axiosInstance.interceptors.request.use(
  (config) => {
    if (config.data instanceof FormData) {
      // Let the browser set multipart/form-data with its boundary
      delete config.headers["Content-Type"];
      delete config.headers["content-type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
