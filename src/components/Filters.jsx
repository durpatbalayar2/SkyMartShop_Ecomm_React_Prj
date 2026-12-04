import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { MAX_PRICE } from "../hooks/productFilter";

const categories = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "smartphones",
  "womens-bags",
  "womens-dresses",
  "womens-shoes",
];

const brands = ["Essence", "Glamour Beauty", "Velvet Touch", "Chic Cosmetics"];

function Filters({ filters, updateFilter, toggleFilter, clearFilters }) {
  return (
    <div className="bg-[#1f1f22] border border-gray-800 rounded-xl p-5 w-full text-white">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gray-700 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={20} className="text-purple-400" />
          <h2 className="text-xl font-bold">Filters</h2>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          className="flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300"
        >
          <RotateCcw size={14} />
          Clear All
        </button>
      </div>

      {/* Price Range */}
      <div className="py-5 border-b border-gray-700">
        <h3 className="font-semibold mb-4">Price Range</h3>

        <div className="flex justify-between text-sm text-gray-400 mb-3">
          <span>$0</span>
          <span className="text-purple-400 font-semibold">
            ${filters.price}
            {filters.price === MAX_PRICE && "+"}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max={MAX_PRICE}
          step="10"
          value={filters.price}
          onChange={(e) => updateFilter("price", Number(e.target.value))}
          className="w-full accent-purple-600 cursor-pointer"
        />

        <p className="text-xs text-gray-500 mt-2">
          {filters.price === MAX_PRICE
            ? "No price limit"
            : `Maximum price: $${filters.price}`}
        </p>
      </div>

      {/* Category */}
      <div className="py-5 border-b border-gray-700">
        <h3 className="font-semibold mb-3">Category</h3>

        <div className="flex flex-col gap-3 max-h-48 overflow-y-auto custom-scrollbar">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-3 text-sm text-gray-400 cursor-pointer hover:text-white capitalize"
            >
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => toggleFilter("categories", category)}
                className="accent-purple-600 w-4 h-4"
              />
              {category.replaceAll("-", " ")}
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="py-5 border-b border-gray-700">
        <h3 className="font-semibold mb-3">Brand</h3>

        <div className="flex flex-col gap-3">
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex items-center gap-3 text-sm text-gray-400 cursor-pointer hover:text-white"
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleFilter("brands", brand)}
                className="accent-purple-600 w-4 h-4"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="py-5 border-b border-gray-700">
        <h3 className="font-semibold mb-3">Customer Rating</h3>

        <div className="flex flex-col gap-3">
          {[4, 3, 2, 1].map((value) => (
            <label
              key={value}
              className="flex items-center gap-3 text-sm text-gray-400 cursor-pointer"
            >
              <input
                type="radio"
                name="rating"
                checked={filters.rating === String(value)}
                onChange={() => updateFilter("rating", String(value))}
                className="accent-purple-600"
              />

              <span className="text-yellow-400">
                {"★".repeat(value)}
                <span className="text-gray-600">{"★".repeat(5 - value)}</span>
              </span>

              <span>& Up</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="py-5 border-b border-gray-700">
        <h3 className="font-semibold mb-3">Availability</h3>

        <label className="flex items-center gap-3 text-sm text-gray-400 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(e) => updateFilter("inStock", e.target.checked)}
            className="accent-purple-600 w-4 h-4"
          />
          In Stock Only
        </label>
      </div>

      {/* Discount */}
      <div className="py-5">
        <h3 className="font-semibold mb-3">Discount</h3>

        <label className="flex items-center gap-3 text-sm text-gray-400 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.discount}
            onChange={(e) => updateFilter("discount", e.target.checked)}
            className="accent-purple-600 w-4 h-4"
          />
          Products on Sale
        </label>
      </div>
    </div>
  );
}

export default Filters;