import { useState } from "react";

export const useProductFilter = (products = []) => {
  const [searchData, setSearchData] = useState("");

  const [filters, setFilters] = useState({
    price: null,
    categories: [],
    brands: [],
    rating: "",
    inStock: false,
    discount: false,
  });

  // Maximum price from original API products
  const maxPrice = products.length
    ? Math.ceil(Math.max(...products.map((p) => p.price)) / 100) * 100
    : 100;

  // If price is null, show all products
  const selectedPrice = filters.price ?? maxPrice;

  const updateFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: prev[name].includes(value)
        ? prev[name].filter((item) => item !== value)
        : [...prev[name], value],
    }));
  };

  const clearFilters = () => {
    setFilters({
      price: null,
      categories: [],
      brands: [],
      rating: "",
      inStock: false,
      discount: false,
    });
    setSearchData("");
  };

  const filteredProducts = products
    .filter(
      (product) =>
        product.title.toLowerCase().includes(searchData.toLowerCase()) &&
        product.price <= selectedPrice &&
        (filters.categories.length === 0 ||
          filters.categories.includes(product.category)) &&
        (filters.brands.length === 0 ||
          filters.brands.includes(product.brand)) &&
        (filters.rating === "" || product.rating >= Number(filters.rating)) &&
        (!filters.inStock || product.stock > 0) &&
        (!filters.discount || product.discountPercentage >= 10),
    )
    .sort((a, b) => a.price - b.price);

  return {
    filteredProducts,
    setSearchData,
    filters: { ...filters, price: selectedPrice },
    updateFilter,
    toggleFilter,
    clearFilters,
    maxPrice,
  };
};
