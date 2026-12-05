
import React from "react";
import { Outlet } from "react-router";
import {
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Star,
  ShoppingCart,
} from "lucide-react";

function AuthLayout() {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#09090f]">

      {/* LEFT SIDE - BRANDING */}
      <section className="relative min-h-[480px] lg:min-h-screen overflow-hidden bg-gradient-to-br from-[#17112e] via-[#24134a] to-[#09090f] text-white flex flex-col justify-between p-7 sm:p-10 lg:p-14">

        {/* Background Effects */}
        <div className="absolute -top-32 -left-24 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]" />

        {/* Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Sky<span className="text-purple-400">Mart</span>
            <span className="text-purple-400">.</span>
          </h1>

          <div className="hidden sm:flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-4 py-2 text-sm text-gray-300">
            <Sparkles size={15} className="text-purple-400" />
            Your shopping destination
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-xl py-12 lg:py-0">

          <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/15 border border-purple-400/20 px-4 py-2 text-sm text-purple-200 mb-7">
            <Sparkles size={16} />
            Discover something amazing
          </div>

          <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.15] tracking-tight">
            Everything you love,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-violet-400 to-pink-400">
              all in one place.
            </span>
          </h2>

          <p className="mt-6 text-gray-300 text-base sm:text-lg leading-relaxed max-w-lg">
            Explore amazing products, discover your favourites,
            and make every shopping experience a little more special.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-9">

            <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/10 transition">
              <ShoppingBag className="text-purple-400 mb-3" size={25} />
              <h3 className="font-semibold text-sm sm:text-base">
                Explore Products
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Find what you love
              </p>
            </div>

            <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/10 transition">
              <Heart className="text-pink-400 mb-3" size={25} />
              <h3 className="font-semibold text-sm sm:text-base">
                Your Favourites
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Keep what you love close
              </p>
            </div>

            <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/10 transition">
              <Truck className="text-blue-400 mb-3" size={25} />
              <h3 className="font-semibold text-sm sm:text-base">
                Easy Shopping
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                A smooth shopping journey
              </p>
            </div>

            <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/10 transition">
              <ShieldCheck className="text-green-400 mb-3" size={25} />
              <h3 className="font-semibold text-sm sm:text-base">
                Your Account
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Manage your shopping
              </p>
            </div>

          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-sm text-gray-400">
            Your style. Your choice. Your SkyMart.
          </p>

          <div className="flex items-center gap-1 text-yellow-400">
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <span className="text-gray-400 text-xs ml-2">
              Made for easy shopping
            </span>
          </div>
        </div>

      </section>

      {/* RIGHT SIDE - LOGIN / REGISTER */}
      <section className="relative min-h-screen bg-[#f5f3ff] flex items-center justify-center px-4 py-12 sm:px-8">

        {/* Decorative Background */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-purple-300/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-indigo-300/30 rounded-full blur-3xl" />

        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 mb-4">
              <ShoppingCart size={27} />
            </div>

            <p className="text-sm font-semibold tracking-widest uppercase text-purple-600">
              Welcome to SkyMart
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_20px_70px_-20px_rgba(88,28,135,0.25)] border border-purple-100/80 p-6 sm:p-9">
            <Outlet />
          </div>

          <p className="text-center text-xs text-gray-500 mt-6">
            © 2026 SkyMart. All rights reserved.
          </p>
        </div>

      </section>
    </div>
  );
}

export default AuthLayout;
