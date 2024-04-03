import axios from "axios";

const accountBaseUrlLocal = "http://localhost:3014/";
const accountBaseUrl = "https://api-mart-profile.onrender.com/";

export const account = axios.create({
  baseURL: `${accountBaseUrl}api/account/v2`,
});

export const system_pos = axios.create({
  baseURL: process.env.API_SYSTEM_POS ?? "http://localhost:1204/api/pos",
});
