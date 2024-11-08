import { Cookies } from '@/utilities';
import axios from 'axios';

const TOKEN_COOKIE_NAME = '_Secure-mart-auth.session.token';

export async function AxiosAuthorizeTokenInterceptor() {
  const { get } = await Cookies();
  const token = get(TOKEN_COOKIE_NAME)?.value;

  axios.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = token;
    }

    return config;
  });
}
