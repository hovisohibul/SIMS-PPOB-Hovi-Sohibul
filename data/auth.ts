import { useMutation, useQuery } from "@tanstack/react-query";
import ApiClient from ".";
import { showMessage } from "@/components/ui/alert/message";
import { useSetCookie } from "cookies-next/client";

export const usePostRegistration = () => {
  const { mutate, isSuccess, error } = useMutation<any, any, any>({
    mutationFn: (payload: IRegister) => ApiClient.auth.post(payload),
    onSuccess: (data: any) => {
      showMessage(data?.message, "success");
    },
  });

  return {
    postData: mutate,
    isSuccess,
    error,
  };
};

export const usePostLogin = () => {
  const setCookie = useSetCookie();
  const { mutate, isSuccess, error, data } = useMutation<any, any, any>({
    mutationFn: (payload: ILogin) => ApiClient.auth.login(payload),
    onSuccess: (data: any) => {
      // console.log(data, 'Cek')
      showMessage(data?.message, "success");
      setCookie("token", data?.data?.token);
    },
  });

  return {
    postData: mutate,
    isSuccess,
    error,
    data,
  };
};

export const useProfile = () => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["profile"],
    queryFn: () => ApiClient.auth.user(),
    retry: 1,
  });

  return {
    profileItems: data?.data as IUser,
    isLoading,
    refetch,
    error,
  };
};
