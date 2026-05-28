import axios from 'axios';
import { message } from 'antd';
import type { ApiResponse } from '@/types/api';

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_PREFIX,
  timeout: 200000,
});

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('managerTokenPre');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => {
    const data = response.data as ApiResponse<unknown>;
    if (data?.code && data.code !== 200) {
      message.error(data.msg || '请求失败');
      return Promise.reject(data);
    }
    return response;
  },
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('managerTokenPre');
      localStorage.removeItem('managerInfoPre');
    }
    return Promise.reject(error);
  },
);

export async function request<T>(url: string, params?: unknown) {
  const response = await httpClient.post<ApiResponse<T>>(url, params);
  return response.data.data;
}
