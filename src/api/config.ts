// api/config.ts

import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_SITE_API_BASE_URL || 'https://admin.sisgesc.net';

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  success: boolean;
  statusCode: number;
}

export const apiKey = "Q0thWlkGHZCilI2kGTQ9zR6obYED5xK7KrMGLwcIkuWsIVi81aPqd7ATf4qHST5HF9PW10npS03VlR+Q8nb1Kk6PsMjHBndzvsaLDBZr/klieBKAAP2lcCs8q0mON/XgBtFbntrSw0s47emCOKM37fB1focr3w8KYJIzvipZtDY="

// Configuração base do Axios
const axiosConfig: AxiosRequestConfig = {
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

// Instância base do Axios
const axiosInstance: AxiosInstance = axios.create(axiosConfig);

// Interceptor para requests
axiosInstance.interceptors.request.use(
  (config) => {
      config.headers.Authorization = `Bearer ${apiKey}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// Interceptor para responses
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Tratamento global de erros
    if (error.response?.status === 401) {
      // Redirecionar para login se não autorizado
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;