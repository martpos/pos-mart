import jwt from 'jsonwebtoken';
import { getCookie } from 'mart-next';
import { Session } from '@/contexts/session';

export async function decryptToken(): Promise<Session | null> {
  try {
    const token = await getCookie('mart-auth.session.token');

    if (token) {
      try {
        const data = jwt.verify(token, 'secret', {
          algorithms: ['HS256'],
        }) as Session;

        return {
          id: data.id,
          email: data.email,
          image: data.image,
          name: data.name,
        };
      } catch (err) {
        return null;
      }
    }

    return null;
  } catch (error) {
    return null;
  }
}
