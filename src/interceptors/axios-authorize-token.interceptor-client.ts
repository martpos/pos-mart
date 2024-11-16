import { KEY_TOKEN_AUTH } from '@/config';
import axios, { AxiosInstance, AxiosStatic } from 'axios';
import { getCookie } from 'cookies-next/client';

export async function AxiosAuthorizeTokenInterceptorClient(
  instance: AxiosStatic | AxiosInstance = axios,
) {
  const token = getCookie(KEY_TOKEN_AUTH);

  instance.interceptors.request.use(
    (config) => {
      config.headers.Authorization = token;
      return config;
    },

    (error) => {
      Promise.reject(error);
    },
  );
}
