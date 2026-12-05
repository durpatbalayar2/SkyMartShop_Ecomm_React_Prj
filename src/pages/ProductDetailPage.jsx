
import { useState } from "react";
import { Link, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
} from "lucide-react";

import { useProductDetailHook } from "../hooks/productDetailHook";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cartSlice";

function ProductDetailPage() {
  const { id } = useParams();

  const dispatch = useDispatch();

  // Local state for selected image and quantity before adding to cart
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Fetch product details
  const { isPending, product, error } = useProductDetailHook(id);

  // Check whether this product already exists in cart
  const cartProduct = cartItems.find(
    (item) => item.id === Number(id)
  );

  const isAdded = !!cartProduct;

  // Get quantity from Redux if added, otherwise use local state
  const quantity = isAdded
    ? cartProduct.quantity
    : selectedQuantity;

  // Add product to cart
  function handleAddToCart() {
    if (!product || product.stock <= 0 || isAdded) return;

    dispatch(
      addToCart({
        product,
        quantity: selectedQuantity,
      })
    );
  }

  // Increase quantity
  function handleIncrease() {
    if (isAdded) {
      dispatch(increaseQuantity(product.id));
    } else {
      setSelectedQuantity((prev) =>
        Math.min(prev + 1, product.stock)
      );
    }
  }

  // Decrease quantity
  function handleDecrease() {
    if (isAdded) {
      dispatch(decreaseQuantity(product.id));
    } else {
      setSelectedQuantity((prev) => Math.max(prev - 1, 1));
    }
  }

  if (isPending) {
    return (
      <div className="min-h-screen bg-[#09090f] flex items-center justify-center">
        <p className="text-violet-400 text-lg animate-pulse">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#09090f] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl text-white font-bold">
          Product not found
        </h2>

        <Link
          to="/main/shop"
          className="text-violet-400 hover:text-violet-300"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : [product.thumbnail];

  const currentImage =
    selectedImage && images.includes(selectedImage)
      ? selectedImage
      : product.thumbnail;

  return (
    <div className="min-h-screen bg-[#09090f] text-white px-4 md:px-8 py-8">

      {/* Back Navigation */}
      <Link
        to="/main/shop"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-violet-400 mb-8 transition"
      >
        <ArrowLeft size={18} />
        Back to Shop
      </Link>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Product Images */}
        <div>

          <div className="bg-[#15151f] border border-gray-800 rounded-2xl p-8 h-[420px] flex items-center justify-center">
            <img
              src={currentImage}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Image Thumbnails */}
          <div className="flex gap-3 mt-4 overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={image}
                onClick={() => setSelectedImage(image)}
                className={`w-20 h-20 shrink-0 bg-[#15151f] rounded-xl border p-2 transition ${
                  currentImage === image
                    ? "border-violet-500"
                    : "border-gray-800 hover:border-gray-600"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <p className="text-violet-400 uppercase tracking-widest text-sm font-semibold">
            {product.category}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-3 leading-tight">
            {product.title}
          </h1>

          <p className="text-gray-400 mt-3">
            Brand:{" "}
            <span className="text-white">
              {product.brand || "N/A"}
            </span>
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-5">
            <div className="flex items-center gap-1 text-yellow-400">
              <Star size={18} fill="currentColor" />
              <span className="font-semibold">
                {product.rating}
              </span>
            </div>

            <span className="text-gray-500 text-sm">
              Product rating
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-6">
            <h2 className="text-4xl font-bold text-violet-400">
              ${Number(product.price).toFixed(2)}
            </h2>

            {product.discountPercentage > 0 && (
              <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-lg text-sm">
                {product.discountPercentage.toFixed(1)}% OFF
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mt-7">
            <h3 className="text-lg font-semibold mb-2">
              Description
            </h3>

            <p className="text-gray-400 leading-7">
              {product.description}
            </p>
          </div>

          {/* Stock */}
          <p className="mt-6 text-sm">
            Availability:{" "}
            <span
              className={
                product.stock > 0
                  ? "text-green-400"
                  : "text-red-400"
              }
            >
              {product.stock > 0
                ? `${product.stock} items in stock`
                : "Out of stock"}
            </span>
          </p>

          {/* Quantity Selector */}
          {product.stock > 0 && (
            <div className="flex items-center gap-5 mt-6">

              <span className="text-gray-300">
                Quantity:
              </span>

              <div className="flex items-center gap-4 bg-[#15151f] border border-gray-700 rounded-xl px-3 py-2">

                <button
                  onClick={handleDecrease}
                  disabled={!isAdded && quantity <= 1}
                  className="text-gray-400 hover:text-white disabled:opacity-40"
                >
                  <Minus size={18} />
                </button>

                <span className="font-semibold w-5 text-center">
                  {quantity}
                </span>

                <button
                  onClick={handleIncrease}
                  disabled={quantity >= product.stock}
                  className="text-gray-400 hover:text-white disabled:opacity-40"
                >
                  <Plus size={18} />
                </button>

              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">

            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0 || isAdded}
              className={`flex-1 flex items-center justify-center gap-2 text-white font-semibold py-4 rounded-xl transition ${
                isAdded
                  ? "bg-green-600 cursor-not-allowed"
                  : "bg-violet-600 hover:bg-violet-700"
              } disabled:opacity-80`}
            >
              <ShoppingCart size={20} />

              {product.stock <= 0
                ? "Out of Stock"
                : isAdded
                  ? "Added to Cart"
                  : "Add to Cart"}
            </button>

            <Link
              to="/main/cart"
              className="flex-1 flex items-center justify-center border border-gray-700 hover:border-violet-500 text-white font-semibold py-4 rounded-xl transition"
            >
              Go to Cart
            </Link>

          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 border-t border-gray-800 pt-7">

            <div className="flex items-center gap-3">
              <Truck className="text-violet-400" size={22} />
              <span className="text-sm text-gray-400">
                Fast Delivery
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-violet-400" size={22} />
              <span className="text-sm text-gray-400">
                Secure Payment
              </span>
            </div>

            <div className="flex items-center gap-3">
              <RotateCcw className="text-violet-400" size={22} />
              <span className="text-sm text-gray-400">
                Easy Returns
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
