import { useQuery } from "@tanstack/react-query";
import ApiClient from ".";

export const useAllService = () => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["services"],
    queryFn: () => ApiClient.service.get(),
    retry: 1,
  });

  return {
    serviceItems: data?.data || [],
    isLoading,
    refetch,
    error,
  };
};
