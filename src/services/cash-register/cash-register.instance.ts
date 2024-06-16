import axios from 'axios';
import { ENDPOINT_CASH_REGISTER } from '@/data';

const cashRegisterInstance = axios.create({
  baseURL: ENDPOINT_CASH_REGISTER,
  withCredentials: true,
});

export default cashRegisterInstance;
