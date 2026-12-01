
import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-KEY": API_KEY,
    },
});

api.interceptors.request.use(
    (config) => {
        if (API_KEY) {
            config.headers.set("X-API-KEY", API_KEY);
        }

        return config;
    },
    (error) => Promise.reject(error)
);
