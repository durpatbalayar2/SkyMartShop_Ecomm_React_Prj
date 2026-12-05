import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart, Minus, Plus } from "lucide-react";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cartSlice";

function ProductsCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Check whether this product already exists in cart
  const cartProduct = cartItems.find((item) => item.id === product.id);

  // Get quantity from Redux
  const quantity = cartProduct?.quantity ?? 0;

  const isAdded = !!cartProduct;

  // Navigate to product details
  const handleProductDetails = () => {
    navigate(`/main/shop/${product.id}`);
  };

  // Add product to cart
  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product,
        quantity: 1,
      }),
    );
  };

  // Increase quantity
  const handleIncrease = () => {
    dispatch(increaseQuantity(product.id));
  };

  // Decrease quantity
  const handleDecrease = () => {
    if (isAdded) {
      dispatch(decreaseQuantity(product.id));
    }
  };

  return (
    <div className="bg-[#1f1f22] rounded-2xl p-5 border border-gray-800 hover:border-gray-600 transition duration-300">
      {/* Product Image */}
      <div
        onClick={handleProductDetails}
        className="bg-[#2b2a2e] rounded-xl h-50 flex items-center justify-center p-5 cursor-pointer"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="mt-6">
        {/* Product Title */}
        <h2
          onClick={handleProductDetails}
          className="text-lg font-bold text-white truncate cursor-pointer hover:text-purple-400 transition"
        >
          {product.title}
        </h2>

        {/* Price */}
        <h3 className="text-2xl font-bold text-green-400 mt-3">
          ${Number(product.price).toFixed(2)}
        </h3>

        {/* Stock */}
        <p className="text-gray-400 mt-2 text-sm">
          Stock:{" "}
          <span className="text-green-400 font-semibold">{product.stock}</span>
        </p>

        {/* Quantity Selector */}
        {isAdded && (
          <div className="flex items-center gap-6 mt-5">
            <button
              onClick={handleDecrease}
              disabled={quantity <= 0}
              className="bg-[#303034] w-12 h-11 rounded-lg text-white hover:bg-gray-600 disabled:opacity-40"
            >
              <Minus className="mx-auto" size={18} />
            </button>

            <span className="text-white font-semibold text-lg">{quantity}</span>

            <button
              onClick={handleIncrease}
              disabled={quantity >= product.stock}
              className="bg-[#303034] w-12 h-11 rounded-lg text-white hover:bg-gray-600 disabled:opacity-40"
            >
              <Plus className="mx-auto" size={18} />
            </button>
          </div>
        )}

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock <= 0 || isAdded}
          className={`w-full mt-6 flex items-center justify-center gap-2 text-white font-semibold py-4 rounded-xl transition duration-300 ${
            isAdded
              ? "bg-green-600 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
          } disabled:opacity-80`}
        >
          <ShoppingCart size={19} />

          {product.stock <= 0
            ? "Out of Stock"
            : isAdded
              ? "Added to Cart"
              : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductsCard;
