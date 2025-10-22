import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ApiClient from ".";
import { showMessage } from "@/components/ui/alert/message";
import { useDispatch } from "react-redux";
import { setIsLoading } from "@/store/loadingSlice";

export const useBalance = () => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["balance"],
    queryFn: () => ApiClient.balance.get(),
    retry: 1,
  });

  return {
    balanceItems: data?.data as IBalance,
    isLoading,
    refetch,
    error,
  };
};

export const usePostTopUp = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { mutate, isSuccess, error } = useMutation<any, any, any>({
    mutationFn: (payload: IFormBalance) => {
      dispatch(setIsLoading({ isLoading: true }));
      return ApiClient.balance.post(payload);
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
    postTopUp: mutate,
    isSuccess,
    error,
  };
};
