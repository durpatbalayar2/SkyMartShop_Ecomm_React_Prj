import ProductsCard from "../components/ProductsCard";
import LoadingProduct from "../components/LoadingProduct";
import { useProductHook } from "../hooks/productHooks";
import SearchFilter from "../components/SearchFilter";
import Filters from "../components/Filters";
import { useState } from "react";
import { useProductFilter } from "../hooks/productFilter";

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

      <div className="flex justify-between border-t-2 border-gray-600 py-2 gap-5">
        <div className="w-[25%]">
          <Filters
            filters={filters}
            updateFilter={updateFilter}
            toggleFilter={toggleFilter}
            clearFilters={clearFilters}
            maxPrice={maxPrice}
          />
        </div>

        <div className="w-[75%] h-273 overflow-y-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 content-start">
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
