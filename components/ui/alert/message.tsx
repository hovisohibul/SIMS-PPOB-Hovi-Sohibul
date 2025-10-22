import toast from "react-hot-toast";

export const showMessage = (msg: string, type = "success") => {
  {
    type === "success" &&
      toast.success(`${msg}`, {
        duration: 4000,
        position: "top-center",
      });
  }
  {
    type === "error" &&
      toast.error(`${msg}`, {
        duration: 4000,
        position: "top-center",
      });
  }
};
