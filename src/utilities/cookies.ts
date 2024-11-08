'use server';

import { cookies } from 'next/headers';

export async function Cookies() {
  return await cookies();
}
