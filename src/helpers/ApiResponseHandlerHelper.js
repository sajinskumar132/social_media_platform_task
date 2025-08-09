import { toast } from "react-toastify";

export const apiResponseHandler = (res) => {
  if (res.status == 201 || res.status == 200) {
    toast.success(res?.data?.message || "Something went wrong");
  } else if (res.status == 400) {
    toast.error(res?.response?.data?.message || "Something went wrong");
  }
};
