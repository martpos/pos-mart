import { MergeEndpoint as mre } from '@/utilities';
import {
  LOCAL_POS_INVENTORY_URL,
  SERVER_POS_INVENTORY_URL,
  SERVER_POS_CASH_REGISTER_URL,
  LOCAL_POS_CASH_REGISTER_URL,
} from './api-ulrs';

export const BASE_URL_INVENTORY_POS = SERVER_POS_INVENTORY_URL || LOCAL_POS_INVENTORY_URL;
export const BASE_URL_CASH_REGISTER_POS =
  SERVER_POS_CASH_REGISTER_URL || LOCAL_POS_CASH_REGISTER_URL;

//server pos inventory
export const ENDPOINT_INVENTORY = mre(BASE_URL_INVENTORY_POS, 'inventory');
export const ENDPOINT_FOLDER = mre(BASE_URL_INVENTORY_POS, 'folder');
export const ENDPOINT_PRODUCT_STANDARDS = mre(BASE_URL_INVENTORY_POS, 'product-standards');

//server pos cash register
export const ENDPOINT_CASH_REGISTER = mre(BASE_URL_CASH_REGISTER_POS, 'cash-registers');
export const ENDPOINT_CASH_REGISTERS = mre(BASE_URL_CASH_REGISTER_POS, 'cash-registers');
export const ENDPOINT_CASH_CLOSING = mre(BASE_URL_CASH_REGISTER_POS, 'cash-closings');
export const ENDPOINT_INVOICE = mre(BASE_URL_CASH_REGISTER_POS, 'invoices');
