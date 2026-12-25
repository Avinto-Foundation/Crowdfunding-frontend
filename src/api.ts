import axios from "axios";
import type { KycData, KycRecord } from "./types";

// Create one axios instance that points at your Django backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",
});

// Add the JWT token to every request, if the user is logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

//Turn any error into a short readable message
export function errorText(err: unknown): string {
  if (!axios.isAxiosError(err)) return "Something went wrong.";
  const data = err.response?.data as
    | Record<string, string[] | string>
    | undefined;
  if (!data) return "Cannot reach the server.";
  if (typeof data.detail === "string") return data.detail;
  return Object.values(data).flat().join(" ");
}

// Send KYC documents as FormData (needed for file uploads)
export function submitKyc(fields: KycData & { organisation_name: string }) {
  const body = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value) body.append(key, value);
  });
  return api.post("/kyc/submit/", body);
}

// Asks the backend for my KYC record. Returns null if I never submitted.
export async function getMyKyc(): Promise<KycRecord | null> {
  try {
    const res = await api.get<KycRecord>("/kyc/me/");
    return res.data;
  } catch {
    return null;
  }
}

export default api;
