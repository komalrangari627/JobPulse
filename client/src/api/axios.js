import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://curly-giggle-r4x5v59prv4pc99q-5012.app.github.dev/api",
  withCredentials: true,
});

export default API;