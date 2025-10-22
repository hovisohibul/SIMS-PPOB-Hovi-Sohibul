import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiClient from ".";
import { useDispatch } from "react-redux";
import { setIsLoading } from "@/store/loadingSlice";
import { showMessage } from "@/components/ui/alert/message";

export const usePayTransaction = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { mutate, isSuccess, error } = useMutation<any, any, any>({
    mutationFn: (payload: ITransaction) => {
      dispatch(setIsLoading({ isLoading: true }));
      return ApiClient.transaction.post(payload);
    },
    onSuccess: (data: any) => {
      showMessage(data?.message, "success");
      setInterval(() => {
        dispatch(setIsLoading({ isLoading: false }));
      }, 4000);
      queryClient.invalidateQueries({
        queryKey: ["balance"],
      });
    },
  });

  return {
    postPay: mutate,
    isSuccess,
    error,
  };
};
