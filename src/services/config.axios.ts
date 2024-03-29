import axios from "axios";

export const account = axios.create({
  baseURL: "https://api-mart-profile.onrender.com/api/account/v2",
});

export const system_pos = axios.create({
  baseURL: process.env.API_SYSTEM_POS ?? "http://localhost:1204/api/pos",
});
