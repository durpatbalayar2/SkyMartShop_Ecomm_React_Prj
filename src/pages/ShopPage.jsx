import ProductsCard from "../components/ProductsCard";
import LoadingProduct from "../components/LoadingProduct";
import { useProductHook } from "../hooks/productHooks";
import SearchFilter from "../components/SearchFilter";
import Filters from "../components/Filters";
import { useState } from "react";
import { useProductFilter } from "../hooks/productFilter";
import { SlidersHorizontal, X } from "lucide-react";

function ShopPage() {
  console.log("ShopPage is rendering..");
  // const [productData, setProductData] = useState([]);
  // const [loading, setLoading] = useState(true);

  // async function getData() {
  //   let data = await getProductDataAPI();
  //   setProductData(data);
  //   setLoading(false);
  // }

  // useEffect(() => {
  //   getData();
  // }, []);

  // // Loading condition
  // if (loading) {
  //   return <LoadingProduct />;
  // }

  let { isPending, error, data } = useProductHook();
  const {
    filteredProducts,
    filters,
    updateFilter,
    toggleFilter,
    clearFilters,
    maxPrice,
    setSearchData,
  } = useProductFilter(data);

  const [showFilters, setShowFilters] = useState(false);

  // Error handling
  if (error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <h1 className="text-red-400 text-xl">{error.message}</h1>
      </div>
    );
  }

  // Loading UI
  if (isPending) {
    return <LoadingProduct />;
  }

  // Search filter

  // const filteredProducts = data.filter((val) =>
  //   val.title.toLowerCase().includes(searchData.toLowerCase()),
  // );

  return (
    <div className="flex flex-col gap-4">
      <SearchFilter searchData={setSearchData} />

      {/* Mobile and Tablet Filter Button */}
      <div className="lg:hidden flex items-center justify-between">
        <p className="text-gray-400 text-sm">
          {filteredProducts.length} products found
        </p>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
        >
          {showFilters ? <X size={18} /> : <SlidersHorizontal size={18} />}
          {showFilters ? "Close Filters" : "Filters"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row lg:justify-between border-t-2 border-gray-600 py-2 gap-5">
        {/* Filters */}
        <div
          className={`w-full lg:w-[25%] ${
            showFilters ? "block" : "hidden"
          } lg:block`}
        >
          <Filters
            filters={filters}
            updateFilter={updateFilter}
            toggleFilter={toggleFilter}
            clearFilters={clearFilters}
            maxPrice={maxPrice}
          />
        </div>

        {/* Products */}
        <div className="w-full lg:w-[75%] h-auto lg:h-273 lg:overflow-y-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 content-start">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((elem) => (
              <ProductsCard key={elem.id} product={elem} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-400">
              No products found
            </p>
          )}
        </div>
      </div>

      
    </div>
  );
}

export default ShopPage;
