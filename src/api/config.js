import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.restcountries.com/countries/v5";
const DEMO_API_KEY = "rc_live_demo";
const API_KEY = import.meta.env.VITE_API_KEY || DEMO_API_KEY;

if (API_KEY === DEMO_API_KEY) {
  console.warn(
    "No valid VITE_API_KEY configured. Using the REST Countries demo key (returns a single sample record). " +
      "Sign up at https://restcountries.com/sign-up and set VITE_API_KEY in .env for full data."
  );
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    // "Content-Type": "application/json",
    "Authorization": `Bearer ${API_KEY}`,
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.message);
    return Promise.reject(error);
  }
);

export default api;