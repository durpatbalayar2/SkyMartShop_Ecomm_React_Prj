import { useQuery } from "@tanstack/react-query";
import { getProductDataAPI } from "../api/productApi";

export const useProductHook = () => {
  const { isPending, data, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProductDataAPI,
    staleTime: 5000, //  Data remains fresh for 5 seconds; after that, it becomes stale.
  });

  

  return {
    isPending,
    data,
    error,
  };
};
