import { ENDPOINT_PRODUCT_STANDARDS } from '@/data';
import axios from 'axios';

export const productStandardInstance = axios.create({
  baseURL: ENDPOINT_PRODUCT_STANDARDS,
  withCredentials: true,
});
