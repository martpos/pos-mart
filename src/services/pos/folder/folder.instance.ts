import axios from "axios";
import { FOLDER_BASE_URL } from "../base-urls";

export const folderInstance = axios.create({
  baseURL: FOLDER_BASE_URL,
  withCredentials: true,
});
