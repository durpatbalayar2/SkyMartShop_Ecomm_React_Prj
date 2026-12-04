import { useEffect, useState } from "react";
import { useParams } from "react-router";

function ProductDetailPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true);

        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!res.ok) {
          throw new Error("Product not found");
        }

        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.log(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) {
    return <h2 className="p-10 text-white">Loading product...</h2>;
  }

  if (!product) {
    return <h2 className="p-10 text-white">Product not found!</h2>;
  }

  return (
    <div className="min-h-screen bg-[#09090f] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 rounded-2xl border border-gray-800 bg-[#171722] p-8 md:grid-cols-2">

        {/* Product Image */}
        <div className="flex items-center justify-center rounded-xl bg-white p-8">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 w-full object-contain"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="mb-3 uppercase tracking-widest text-violet-400">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="mt-5 text-2xl font-bold text-violet-400">
            ${product.price}
          </p>

          <p className="mt-6 leading-8 text-gray-400">
            {product.description}
          </p>

          <p className="mt-5 text-yellow-400">
            ⭐ {product.rating?.rate} / 5
            <span className="ml-2 text-gray-400">
              ({product.rating?.count} reviews)
            </span>
          </p>

          <button className="mt-8 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-700">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductDetailPage;