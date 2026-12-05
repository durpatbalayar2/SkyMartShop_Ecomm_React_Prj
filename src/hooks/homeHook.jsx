
import { useProductHook } from "./productHooks";

export const useHomeHook = () => {
  const { isPending, error, data } = useProductHook();

  const products = data ?? [];

  // Get unique categories
  const categories = [
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    ),
  ];

  // Get top 4 rated products
  const featuredProducts = [...products]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, 4);

  return {
    isPending,
    error,
    categories,
    featuredProducts,
  };
};
