import axios from "axios";

export const documentApi = axios.create({
  baseURL: "/api",
  timeout: 60_000,
});

export const aiApi = axios.create({
  baseURL: "/ai",
  timeout: 10_000,
});
