import axios from "axios";

const api = axios.create({ baseURL: "http://127.0.0.1:8000/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function errorText(err) {
  const data = err.response?.data;
  if (!data) return "Cannot reach the server.";
  if (data.detail) return data.detail;
  return Object.values(data).flat().join(" ");
}

export default api;