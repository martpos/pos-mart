import { encryptJSON } from './mart-crypto';

const mart_client_id = process.env.MART_CLIENT_ID;
const mart_state_secret_key = process.env.MART_STATE_SECRET_KEY;
const mart_expire_secret_key = process.env.MART_EXPIRE_SECRET_KEY;
const mart_state_public = process.env.MART_STATE_PUBLIC;

export function generateUrlToAuth(lang?: string) {
  if (mart_client_id && mart_state_secret_key && mart_expire_secret_key && mart_state_public) {
    const fiveMin = Date.now() + 5 * 60 * 1000;
    const dateExpire = new Date(fiveMin);
    const expires = encryptJSON(`${dateExpire}`, mart_expire_secret_key);
    const state_public = encryptJSON(mart_state_public, mart_state_secret_key);
    const url = `http://localhost:3000/${lang ?? 'en'}/auth/internal-authorize?authorize=internal&mart_client_id=${mart_client_id}&state=${state_public}&expires=${expires}`;
    return url;
  }
  return null;
}
