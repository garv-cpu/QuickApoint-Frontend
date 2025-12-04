// api.js
import axios from "axios";

let authToken = null;
let userRole = null;

export const setAuthToken = (token) => {
  authToken = token;
};

export const setUserRole = (role) => {
  userRole = role;
};

const api = axios.create({
  baseURL: "https://quickapoint-backend.onrender.com",
});

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  if (userRole) {
    config.headers["x-user-role"] = userRole;
  }
  return config;
});

export default api;
