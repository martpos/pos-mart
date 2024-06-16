import { MergeEndpoint as mre } from '@/utilities';
import { LOCAL_POS_INVENTORY_URL, SERVER_POS_INVENTORY_URL } from './api-ulrs';

export const BASE_URL_INVENTORY_POS = SERVER_POS_INVENTORY_URL || LOCAL_POS_INVENTORY_URL;
export const BASE_URL_CASH_REGISTER_POS = SERVER_POS_INVENTORY_URL || LOCAL_POS_INVENTORY_URL;

export const ENDPOINT_INVENTORY = mre(BASE_URL_INVENTORY_POS, 'inventory');
export const ENDPOINT_FOLDER = mre(BASE_URL_INVENTORY_POS, 'folder');
export const ENDPOINT_BASIC_PRODUCT = mre(BASE_URL_INVENTORY_POS, 'basicProduct');
export const ENDPOINT_CASH_REGISTER = mre(BASE_URL_CASH_REGISTER_POS, 'cash-registers');
