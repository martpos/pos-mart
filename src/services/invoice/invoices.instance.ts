import { ENDPOINT_INVOICE } from '@/data';
import axios from 'axios';

export const invoicesInstance = axios.create({
  baseURL: ENDPOINT_INVOICE,
  withCredentials: true,
});
