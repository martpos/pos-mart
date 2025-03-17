import { DOMAIN } from '@/config';
import axios from 'axios';

export const instanceGateway = axios.create({
  baseURL: `${DOMAIN}/en/api/gateway`,
  withCredentials: true,
});
