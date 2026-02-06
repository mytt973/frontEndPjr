import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8043/",
  // headers: { "Access-Control-Allow-Origin": "http:"" },
  // "Content-Type": "application/json",
});

export default api;
