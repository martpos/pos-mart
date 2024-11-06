import axios from 'axios';
import { ENDPOINT_CASH_REGISTERS } from '@/data';

const cashRegistersInstance = axios.create({
  baseURL: ENDPOINT_CASH_REGISTERS,
  withCredentials: true,
});

export default cashRegistersInstance;
