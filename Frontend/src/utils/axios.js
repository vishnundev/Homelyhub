// src/utils/axios.js

import axios from "axios";
import qs from "qs";

export const axiosInstance = axios.create({
  // Use Vite's way of accessing environment variables
  baseURL: import.meta.env.VITE_API_BASE_URL, 
  withCredentials: true,
  // This is crucial for sending array parameters like amenities correctly
  paramsSerializer: (params) => {
    return qs.stringify(params, { arrayFormat: "repeat" });
  },
});