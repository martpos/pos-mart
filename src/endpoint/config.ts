import axios from "axios";

const API_PRODUCTION_ACCOUNT = `https://api-mart-profile.onrender.com/api/account/v2`;
const API_LOCAL_ACCOUNT = ` http://localhost:3014/api/account/v2`;
const APCU = true ? API_PRODUCTION_ACCOUNT : API_LOCAL_ACCOUNT;

export const account = axios.create({
  baseURL: APCU,
  withCredentials: true,
});

const API_PRODUCTION_POS_URL = `https://mart-api-system-pos.onrender.com/api/pos`;
const API_LOCAL_POS_URL = `http://localhost:1204/api/pos`;

export const pos = axios.create({
  baseURL: API_PRODUCTION_POS_URL,
});
