import axios from 'axios';
import { ENDPOINT_BASIC_PRODUCT } from '@/data';

const basicProductInstance = axios.create({
  baseURL: ENDPOINT_BASIC_PRODUCT,
  withCredentials: true,
});

export default basicProductInstance;
