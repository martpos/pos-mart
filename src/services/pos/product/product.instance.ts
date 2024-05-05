import axios from "axios";
import { PRODUCT_BASE_URL } from "../base-urls";

export const productInstance = axios.create({
  baseURL: PRODUCT_BASE_URL,
  withCredentials: true,
});
