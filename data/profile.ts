import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiClient from ".";
import { showMessage } from "@/components/ui/alert/message";

export const useUpdateProfiles = () => {
  const queryClient = useQueryClient();
  const { mutate, isSuccess, error } = useMutation<any, any, any>({
    mutationKey: ["update"],
    mutationFn: (payload: IFormProfile) => ApiClient.profile.update(payload),
    onSuccess: (data: any) => {
      showMessage(data?.message, "success");
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });

  return {
    updateProfile: mutate,
    isSuccess,
    error,
  };
};
