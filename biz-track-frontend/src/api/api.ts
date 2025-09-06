import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true // ako koristiš cookie za refresh
});

// attach access token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// simple refresh logic if backend supports /auth/refresh
// api.interceptors.response.use(
//   res => res,
//   async (error) => {
//     const original = error.config;
//     if (error.response?.status === 401 && !original._retry) {
//       original._retry = true;
//       try {
//         const resp = await axios.post(`${API_BASE.replace('/api','')}/api/auth/refresh`, {}, { withCredentials: true });
//         const newToken = resp.data?.accessToken;
//         if (newToken) {
//           localStorage.setItem("accessToken", newToken);
//           axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
//           return api(original);
//         }
//       } catch (e) {
//         // redirect to login handled elsewhere
//       }
//     }
//     return Promise.reject(error);
//   }
// );

export default api;
