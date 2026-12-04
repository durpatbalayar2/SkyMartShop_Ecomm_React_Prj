import React from "react";

function LoadingProduct() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-black">
      {/* Spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>

        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 animate-spin"></div>
      </div>

      {/* Loading Text */}
      <h2 className="text-white text-xl font-semibold mt-6">Loading...</h2>

      <p className="text-gray-400 text-sm mt-2">
        Please wait while we fetch your products.
      </p>
    </div>
  );
}

export default LoadingProduct;
