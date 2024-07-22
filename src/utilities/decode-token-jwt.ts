import { jwtDecode } from 'jwt-decode';
import { getCookie } from 'cookies-next';

export interface Session {
  id: string;
  image: string;
  name: string;
  email: string;
}

export function decodeToken(): Session | null {
  try {
    const token = getCookie('mart-auth.session-token');

    if (token) {
      const data = jwtDecode<Session>(token);
      return {
        email: data.email,
        id: data.id,
        image: data.image,
        name: data.name,
      };
    }
    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}
