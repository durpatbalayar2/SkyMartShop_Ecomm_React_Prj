import React, { useState } from "react";

function ProductsCard({ product }) {
  return (
    <div className="bg-[#1f1f22]   rounded-2xl p-5 border border-gray-800 hover:border-gray-600 transition duration-300">
      {/* Product Image */}
      <div className="bg-[#2b2a2e] rounded-xl h-50 flex items-center justify-center p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="mt-6">
        {/* Product Title */}
        <h2 className="text-lg font-bold text-white truncate">
          {product.title}
        </h2>

        {/* Price */}
        <h3 className="text-2xl font-bold text-green-400 mt-3">
          ${product.price}
        </h3>

        {/* Stock */}
        <p className="text-gray-400 mt-2 text-sm">
          Stock:{" "}
          <span className="text-green-400 font-semibold">{product.stock}</span>
        </p>

        {/* Quantity Selector */}
        <div className="flex items-center gap-6 mt-5">
          <button className="bg-[#303034] w-12 h-11 rounded-lg text-white text-xl hover:bg-gray-600 disabled:opacity-40">
            -
          </button>

          <span className="text-white font-semibold text-lg">{1}</span>

          <button className="bg-[#303034] w-12 h-11 rounded-lg text-white text-xl hover:bg-gray-600 disabled:opacity-40">
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl transition duration-300 disabled:bg-gray-600">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductsCard;
