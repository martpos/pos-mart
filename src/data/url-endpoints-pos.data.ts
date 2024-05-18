const POS_URL_SERVER = process.env.API_SYSTEM_POS_;
const POS_URL_LOCAL = "http://localhost:1204/api/pos/v2";

export const POS_BASE_URL = POS_URL_SERVER ?? POS_URL_LOCAL;

export const POS_INVENTORY_BASE_URL = POS_BASE_URL + "/inventory";
export const POS_FOLDER_BASE_URL = POS_BASE_URL + "/folder";
export const POS_PRODUCT_BASE_URL = POS_BASE_URL + "/product";
export const POS_BASIC_PRODUCT_BASE_URL = POS_BASE_URL + "/basicProduct";
