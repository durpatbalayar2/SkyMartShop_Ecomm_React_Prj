
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/cartSlice";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Free shipping for orders above $100
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 10;

  const total = subtotal + shipping;

  // Empty cart UI
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#09090f] text-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">

          <div className="w-24 h-24 mx-auto bg-[#171722] rounded-full flex items-center justify-center">
            <ShoppingBag size={40} className="text-violet-400" />
          </div>

          <h1 className="text-3xl font-bold mt-6">
            Your Cart is Empty
          </h1>

          <p className="text-gray-400 mt-3">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/main/shop"
            className="inline-flex items-center gap-2 mt-7 bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl font-semibold transition"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090f] text-white px-4 md:px-8 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              Shopping Cart
            </h1>

            <p className="text-gray-400 mt-2">
              You have {cartItems.length} different products in your cart.
            </p>
          </div>

          <button
            onClick={() => dispatch(clearCart())}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
          >
            <Trash2 size={18} />
            Clear Cart
          </button>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Products */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#15151f] border border-gray-800 rounded-2xl p-5 flex flex-col sm:flex-row gap-5"
              >

                {/* Product Image */}
                <Link
                  to={`/main/shop/${item.id}`}
                  className="bg-[#20202b] rounded-xl w-full sm:w-36 h-36 shrink-0 flex items-center justify-center p-4"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between gap-4">

                  <div>
                    <p className="text-violet-400 text-xs uppercase">
                      {item.category}
                    </p>

                    <Link to={`/main/shop/${item.id}`}>
                      <h2 className="text-lg font-bold mt-2 hover:text-violet-400 transition">
                        {item.title}
                      </h2>
                    </Link>

                    <p className="text-gray-400 text-sm mt-2">
                      ${Number(item.price).toFixed(2)} each
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 bg-[#20202b] border border-gray-700 rounded-xl px-3 py-2">

                      <button
                        onClick={() =>
                          dispatch(decreaseQuantity(item.id))
                        }
                        disabled={item.quantity <= 0}
                        className="text-gray-400 hover:text-white disabled:opacity-40"
                      >
                        <Minus size={17} />
                      </button>

                      <span className="font-semibold w-5 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                        disabled={item.quantity >= item.stock}
                        className="text-gray-400 hover:text-white disabled:opacity-40"
                      >
                        <Plus size={17} />
                      </button>

                    </div>

                    {/* Item Total */}
                    <p className="text-xl font-bold text-violet-400">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                  </div>

                </div>

                {/* Remove Button */}
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="self-start text-gray-500 hover:text-red-400 transition"
                  title="Remove product"
                >
                  <Trash2 size={20} />
                </button>

              </div>
            ))}

            {/* Continue Shopping */}
            <Link
              to="/main/shop"
              className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 mt-2"
            >
              <ShoppingCart size={18} />
              Continue Shopping
            </Link>

          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">

            <div className="bg-[#15151f] border border-gray-800 rounded-2xl p-6 sticky top-6">

              <h2 className="text-xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between text-gray-400 mb-4">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-400 mb-4">
                <span>Shipping</span>
                <span>
                  {shipping === 0
                    ? "Free"
                    : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {subtotal > 0 && subtotal < 100 && (
                <p className="text-xs text-violet-400 mb-4">
                  Add ${(100 - subtotal).toFixed(2)} more to get free shipping.
                </p>
              )}

              <div className="border-t border-gray-700 pt-5 mt-5">

                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-violet-400">
                    ${total.toFixed(2)}
                  </span>
                </div>

              </div>

              <button
                className="w-full mt-7 flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-4 rounded-xl transition"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Taxes and final delivery details can be confirmed at checkout.
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;
