import { useQuery } from "@tanstack/react-query";
import { getProductByIdAPI } from "../api/productApi";

export const useProductDetailHook = (id) => {
  const { isPending, data, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductByIdAPI(id),
    enabled: !!id,
  });

  return {
    isPending,
    product: data,
    error,
  };
};