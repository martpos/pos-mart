import { ENDPOINT_FOLDER } from '@/data';
import axios from 'axios';

export const folderInstance = axios.create({
  baseURL: ENDPOINT_FOLDER,
  withCredentials: true,
});
