import { useQuery } from "@tanstack/react-query";
import ApiClient from ".";

export const useAllBanner = () => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["banners"],
    queryFn: () => ApiClient.banner.get(),
    retry: 1,
  });

  return {
    bannerItems: data?.data || [],
    isLoading,
    refetch,
    error,
  };
};
