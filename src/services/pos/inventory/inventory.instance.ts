import axios from "axios";
import { INVENTORY_BASE_URL } from "../base-urls";

export const inventoryInstance = axios.create({
  baseURL: INVENTORY_BASE_URL,
  withCredentials: true,
});
