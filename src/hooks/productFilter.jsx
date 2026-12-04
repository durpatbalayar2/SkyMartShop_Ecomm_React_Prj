import { useState } from "react";

export const MAX_PRICE = 500;

const initialFilters = {
  price: MAX_PRICE,
  categories: [],
  brands: [],
  rating: "",
  inStock: false,
  discount: false,
};

export const useProductFilter = (products = []) => {
  const [searchData, setSearchData] = useState("");
  const [filters, setFilters] = useState(initialFilters);

  // for price, rating, inStock, discount
  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // for categories and brands (add or remove)
  const toggleFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: prev[name].includes(value)
        ? prev[name].filter((item) => item !== value)
        : [...prev[name], value],
    }));
  };

  const clearFilters = () => setFilters(initialFilters);

  const { price, categories, brands, rating, inStock, discount } = filters;

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchData.toLowerCase()) &&
      // slider at the maximum means "no price limit"
      (price === MAX_PRICE || product.price <= price) &&
      (categories.length === 0 || categories.includes(product.category)) &&
      (brands.length === 0 || brands.includes(product.brand)) &&
      (rating === "" || product.rating >= Number(rating)) &&
      (!inStock || product.stock > 0) &&
      (!discount || product.discountPercentage >= 10)
  );

  return {
    filteredProducts,
    setSearchData,
    filters,
    updateFilter,
    toggleFilter,
    clearFilters,
  };
};