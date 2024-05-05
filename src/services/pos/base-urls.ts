export const POS_BASE_URL =
  process.env.API_SYSTEM_POS_ ?? "http://localhost:1204/api/pos/v2";

export const INVENTORY_BASE_URL = POS_BASE_URL + "/inventory";
export const FOLDER_BASE_URL = POS_BASE_URL + "/folder";
export const PRODUCT_BASE_URL = POS_BASE_URL + "/product";
