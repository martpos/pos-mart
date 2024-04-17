// import { getCookie } from "@/utilities/cookies";
import { InternalAxiosRequestConfig } from "axios";
import { getCookie } from "mart-next";

interface Request extends InternalAxiosRequestConfig<any> {}

export async function setTokenInterceptor(request: Request) {
  return await config(request).catch(error);
}

const config = async (request: Request) => {
  request.headers.Authorization = await getCookie("next-auth.session-token");
  return request;
};

const error = (err: any) => {
  return Promise.reject(err);
};
