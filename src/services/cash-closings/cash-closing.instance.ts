import axios from 'axios';
import { ENDPOINT_CASH_CLOSING } from '@/data';

const cashClosingInstance = axios.create({
  baseURL: ENDPOINT_CASH_CLOSING,
  withCredentials: true,
});

export default cashClosingInstance;
