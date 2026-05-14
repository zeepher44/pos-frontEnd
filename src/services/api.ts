import axios from "axios";

const API_BASE_URL = "http://localhost:5000"

// const api = axios.create({
//     baseURL: API_BASE_URL,
//     headers:{
//         'Content-Type' : 'application/json'
//     }
// })

// export const authService = {
//     register  : async (userData: any)=> {
//         const response = await api.post('/api/v1/auth/register', userData);
//         return response.data
//     },
//     login: async (credentials: any) =>{
//         const response = await api.post('/api/v1/auth/login', credentials)
//         return response.data

//     },
//     getUser: async ()=>{
//         const token = localStorage.getItem("token");
//         const response = await api.get('/api/v1/auth/user',{
//             headers:{
//                 Authorization: `Bearer ${token}`
//             }
//         })
//         return response.data
//     }
// }

// export default api

// src/services/api.ts

export const api = axios.create({
  baseURL: API_BASE_URL
});

// Request Interceptor: Token ကို Header ထဲ အမြဲထည့်ပေးဖို့
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor: 401 Unauthorized (Token ကုန်ခြင်း) ကို စောင့်ကြည့်ဖို့
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token သက်တမ်းကုန်ရင် localStorage ရှင်းပြီး Login ကို ပို့မယ်
      localStorage.removeItem("token");
      window.location.href = "/login"; // Force redirect
    }
    return Promise.reject(error);
  }
);
// ✅ authService - အခုဆိုရင် Header logic တွေ မလိုတော့ဘူး
export const authService = {
  register: (userData: any) => api.post('/api/v1/auth/register', userData).then(res => res.data),
  login: (credentials: any) => api.post('/api/v1/auth/login', credentials).then(res => res.data),
  getCurrentUser: () => api.get('/api/v1/auth/user').then(res => res.data),
};