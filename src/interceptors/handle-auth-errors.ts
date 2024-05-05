import { toast } from "sonner";

export function handleAuthErrors(err: any) {
  if (err.response.data.type === "auth") {
    if (err.response.data.code === 403) {
      toast.warning(err.response.data.message);
    }
    if (err.response.data.code === 401) {
      toast.error(err.response.data.message);
    }
  }
  return Promise.reject(err);
}
