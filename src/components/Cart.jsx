
import React from "react";
import { Link } from "react-router";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Tag,
} from "lucide-react";

function Cart() {
  // Sample cart data for UI
  const cartItems = [
    {
      id: 1,
      title: "Premium Wireless Headphones",
      category: "Electronics",
      price: 120,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 2,
      title: "Classic Running Shoes",
      category: "Fashion",
      price: 85,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 3,
      title: "Modern Smart Watch",
      category: "Accessories",
      price: 150,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
  ];

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 200 ? 0 : 10;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#09090f] px-5 py-12 text-white md:px-12">

      {/* Header */}
      <div className="mx-auto mb-10 max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-violet-400">
          Your Shopping Bag
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Shopping Cart
            </h1>
            <p className="mt-2 text-gray-400">
              Review your items before checkout.
            </p>
          </div>

          <Link
            to="/main/products"
            className="flex items-center gap-2 text-sm text-violet-400 transition hover:text-violet-300"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* Cart Content */}
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-3">

        {/* Cart Products */}
        <div className="space-y-5 lg:col-span-2">

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-5 rounded-2xl border border-gray-800 bg-[#15151f] p-5 sm:flex-row sm:items-center"
            >
              {/* Image */}
              <div className="flex h-36 w-full items-center justify-center rounded-xl bg-white p-3 sm:w-36">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-violet-400">
                  {item.category}
                </p>

                <h2 className="text-lg font-semibold">
                  {item.title}
                </h2>

                <p className="mt-2 text-xl font-bold text-white">
                  ${item.price}
                </p>

                {/* Quantity */}
                <div className="mt-4 flex items-center gap-3">
                  <button className="rounded-lg border border-gray-700 p-2 transition hover:border-violet-500 hover:bg-violet-600/20">
                    <Minus size={15} />
                  </button>

                  <span className="min-w-6 text-center font-semibold">
                    {item.quantity}
                  </span>

                  <button className="rounded-lg border border-gray-700 p-2 transition hover:border-violet-500 hover:bg-violet-600/20">
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              {/* Price & Remove */}
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <p className="text-lg font-bold text-violet-400">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button className="flex items-center gap-2 text-sm text-red-400 transition hover:text-red-300">
                  <Trash2 size={17} />
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Bottom Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
            <Link
              to="/main/products"
              className="flex items-center gap-2 rounded-xl border border-gray-700 px-5 py-3 text-sm font-semibold transition hover:border-violet-500"
            >
              <ArrowLeft size={17} />
              Continue Shopping
            </Link>

            <button className="text-sm text-red-400 transition hover:text-red-300">
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="rounded-2xl border border-gray-800 bg-[#15151f] p-6 lg:sticky lg:top-24">
          <h2 className="mb-6 text-xl font-bold">
            Order Summary
          </h2>

          <div className="space-y-4 border-b border-gray-800 pb-6">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span className="font-semibold text-white">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Shipping</span>
              <span className="font-semibold text-white">
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Discount</span>
              <span className="font-semibold text-green-400">
                -$0.00
              </span>
            </div>
          </div>

          {/* Coupon */}
          <div className="my-6">
            <label className="mb-3 block text-sm font-medium text-gray-300">
              Promo Code
            </label>

            <div className="flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-gray-700 px-3">
                <Tag size={17} className="text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter code"
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-600"
                />
              </div>

              <button className="rounded-xl bg-violet-600 px-4 text-sm font-semibold transition hover:bg-violet-700">
                Apply
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between border-t border-gray-800 pt-5">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold text-violet-400">
              ${total.toFixed(2)}
            </span>
          </div>

          <button className="mt-7 w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 font-bold transition hover:opacity-90">
            Proceed to Checkout
          </button>

          {/* Security */}
          <div className="mt-6 space-y-4 border-t border-gray-800 pt-5">
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <ShieldCheck size={20} className="text-green-400" />
              Secure and safe checkout
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Truck size={20} className="text-violet-400" />
              Free shipping on orders above $200
            </div>
          </div>
        </div>
      </div>

      {/* Trust Section */}
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 rounded-2xl border border-gray-800 bg-[#15151f] p-6 text-center sm:grid-cols-3">
        <div>
          <ShieldCheck className="mx-auto mb-2 text-violet-400" size={25} />
          <h3 className="font-semibold">Secure Payment</h3>
          <p className="mt-1 text-sm text-gray-500">
            Your payments are protected
          </p>
        </div>

        <div>
          <Truck className="mx-auto mb-2 text-violet-400" size={25} />
          <h3 className="font-semibold">Fast Delivery</h3>
          <p className="mt-1 text-sm text-gray-500">
            Reliable delivery service
          </p>
        </div>

        <div>
          <ShoppingBag className="mx-auto mb-2 text-violet-400" size={25} />
          <h3 className="font-semibold">Easy Returns</h3>
          <p className="mt-1 text-sm text-gray-500">
            Hassle-free shopping experience
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
