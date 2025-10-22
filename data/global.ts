import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiClient from ".";
import { showMessage } from "@/components/ui/alert/message";

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { mutate, isSuccess, data, error } = useMutation<any, any, any>({
    mutationFn: (file: File) => ApiClient.upload.upload(file),
    onSuccess: (data: any) => {
      showMessage(data?.message, "success");
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });

  return {
    uploadPost: mutate,
    isSuccess,
    data,
    error,
  };
};
