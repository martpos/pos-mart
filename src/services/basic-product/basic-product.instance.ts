import axios from "axios";
import { POS_BASIC_PRODUCT_BASE_URL } from "@/data";

const basicProductInstance = axios.create({
  baseURL: POS_BASIC_PRODUCT_BASE_URL,
  withCredentials: true,
});

export default basicProductInstance;
