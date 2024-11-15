import { Cookies } from '@/utilities';
import axios, { AxiosInstance, AxiosStatic } from 'axios';

const TOKEN_COOKIE_NAME = '_Secure-mart-auth.session.token';

export async function AxiosAuthorizeTokenInterceptor(
  instance: AxiosStatic | AxiosInstance = axios,
) {
  const { get } = await Cookies();
  const token = get(TOKEN_COOKIE_NAME)?.value;

  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = token;
    }

    return config;
  });
}
