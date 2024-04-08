export const POS_BASE_URL =
  process.env.__API_SYSTEM_POS ?? "http://localhost:1204/api/pos/v2";

export const INVENTORY_BASE_URL = POS_BASE_URL + "/inventory";
