import { ENDPOINT_INVENTORY } from '@/data';
import axios from 'axios';

export const inventoryInstance = axios.create({
  baseURL: ENDPOINT_INVENTORY,
  withCredentials: true,
});
