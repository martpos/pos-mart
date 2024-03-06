import axios from "axios";

const API_PRODUCTION_PROFILE_URL = `https://api-mart-profile.onrender.com/api/account/v2`;
const API_LOCAL_PROFILE_URL = ` http://localhost:3014/api/account/v2`;

const API_PRODUCTION_POS_URL = `https://api-mart-pos.onrender.com/api/pos`;
const API_LOCAL_POS_URL = `http://localhost:1204/api/pos`;

export const account = axios.create({
  baseURL: API_PRODUCTION_PROFILE_URL,
  withCredentials: true,
});

export const pos = axios.create({
  baseURL: API_PRODUCTION_POS_URL,
});
