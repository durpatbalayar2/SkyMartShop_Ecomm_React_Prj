
import React from "react";
import { Link } from "react-router";

function HomePage() {

  const categories = [
    { name: "Electronics", icon: "⌘", items: "120+ Products" },
    { name: "Fashion", icon: "✧", items: "250+ Products" },
    { name: "Accessories", icon: "◈", items: "80+ Products" },
    { name: "Lifestyle", icon: "◇", items: "100+ Products" },
  ];

  const products = [
    {
      id: 1,
      name: "Premium Headphones",
      category: "Electronics",
      price: 2499,
      oldPrice: 3999,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30b?w=600",
      badge: "BEST SELLER",
    },
    {
      id: 2,
      name: "Minimalist Watch",
      category: "Accessories",
      price: 3299,
      oldPrice: 4999,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      badge: "TRENDING",
    },
    {
      id: 3,
      name: "Classic Sneakers",
      category: "Fashion",
      price: 1899,
      oldPrice: 2999,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      badge: "POPULAR",
    },
    {
      id: 4,
      name: "Urban Backpack",
      category: "Lifestyle",
      price: 1499,
      oldPrice: 2499,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
      badge: "NEW",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">

        <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-40 right-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Hero Content */}
          <div>

            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 px-4 py-2 rounded-full text-sm text-violet-300">
              <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></span>
              Discover the latest collection
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mt-7 tracking-tight">
              Elevate Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                Everyday Style.
              </span>
            </h1>

            <p className="text-gray-400 text-lg mt-6 leading-8 max-w-lg">
              Discover products that match your lifestyle.
              Explore premium collections, trending styles
              and exclusive deals all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                to="/main/products"
                className="bg-violet-600 hover:bg-violet-500 px-8 py-4 rounded-xl font-semibold transition shadow-lg shadow-violet-600/20"
              >
                Explore Collection →
              </Link>

              <Link
                to="/main/products"
                className="border border-gray-700 hover:border-violet-500 px-8 py-4 rounded-xl font-semibold transition"
              >
                View Products
              </Link>

            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14">

              <div>
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-gray-500 text-sm mt-1">Happy Customers</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">500+</h3>
                <p className="text-gray-500 text-sm mt-1">Products</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">4.9</h3>
                <p className="text-gray-500 text-sm mt-1">Customer Rating</p>
              </div>

            </div>

          </div>

          {/* Hero Image */}
          <div className="relative">

            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/30 to-fuchsia-500/10 blur-3xl"></div>

            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                alt="Premium shopping collection"
                className="w-full h-[420px] md:h-[520px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              <div className="absolute bottom-7 left-7 right-7">

                <p className="text-violet-300 text-sm font-semibold tracking-widest">
                  THE NEW SEASON
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  Find Your Next Favorite.
                </h2>

                <p className="text-gray-300 mt-2">
                  A better way to shop starts here.
                </p>

              </div>

            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-5 md:-left-10 bg-[#181824] border border-white/10 p-5 rounded-2xl shadow-xl">
              <p className="text-gray-400 text-xs">Shopping experience</p>
              <h3 className="text-xl font-bold mt-1">
                Premium <span className="text-violet-400">Quality ✦</span>
              </h3>
            </div>

          </div>

        </div>
      </section>


      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex justify-between items-end mb-10">

          <div>
            <p className="text-violet-400 text-sm font-semibold tracking-widest">
              EXPLORE COLLECTIONS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Shop By Category
            </h2>

            <p className="text-gray-500 mt-3">
              Everything you need, all in one place.
            </p>
          </div>

          <Link
            to="/main/products"
            className="hidden sm:block text-violet-400 hover:text-violet-300"
          >
            View All →
          </Link>

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

          {categories.map((category) => (

            <Link
              to="/main/products"
              key={category.name}
              className="group bg-[#13131d] border border-white/5 hover:border-violet-500/50 rounded-2xl p-7 transition duration-300 hover:-translate-y-2"
            >

              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 text-3xl group-hover:bg-violet-600 group-hover:text-white transition">
                {category.icon}
              </div>

              <h3 className="text-lg font-semibold mt-6">
                {category.name}
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                {category.items}
              </p>

              <p className="text-violet-400 text-sm mt-5">
                Explore →
              </p>

            </Link>

          ))}

        </div>
      </section>


      {/* FEATURED PRODUCTS */}
      <section className="bg-[#0e0e17] border-y border-white/5">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="flex justify-between items-end mb-10">

            <div>
              <p className="text-violet-400 text-sm font-semibold tracking-widest">
                HANDPICKED FOR YOU
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Trending Products
              </h2>

              <p className="text-gray-500 mt-3">
                Products everyone is talking about.
              </p>
            </div>

            <Link
              to="/main/products"
              className="text-violet-400 hover:text-violet-300"
            >
              View All →
            </Link>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {products.map((product) => (

              <div
                key={product.id}
                className="group bg-[#171722] border border-white/5 rounded-2xl overflow-hidden hover:border-violet-500/40 transition duration-300"
              >

                {/* Product Image */}
                <div className="relative overflow-hidden bg-[#20202b]">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-violet-600 text-white text-[10px] tracking-wider font-bold px-3 py-2 rounded-lg">
                    {product.badge}
                  </span>

                  <button
                    type="button"
                    aria-label={`Add ${product.name} to wishlist`}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md hover:bg-violet-600 transition text-xl"
                  >
                    ♡
                  </button>

                </div>


                {/* Product Details */}
                <div className="p-5">

                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {product.category}
                  </p>

                  <h3 className="text-lg font-semibold mt-2 group-hover:text-violet-400 transition">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2 mt-3">

                    <span className="text-yellow-400">★</span>

                    <span className="text-sm text-gray-300">
                      {product.rating}
                    </span>

                    <span className="text-gray-600 text-xs">
                      Customer rating
                    </span>

                  </div>

                  <div className="flex items-center gap-3 mt-5">

                    <span className="text-xl font-bold text-white">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-500 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>

                  </div>

                  <Link
                    to="/main/products"
                    className="block text-center mt-5 bg-white/5 border border-white/10 hover:bg-violet-600 hover:border-violet-600 py-3 rounded-xl text-sm font-semibold transition"
                  >
                    Explore Product →
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-950 via-[#35166b] to-[#17112c] border border-violet-500/20 p-9 md:p-16">

          <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full bg-fuchsia-500/20 blur-[100px]"></div>

          <div className="relative max-w-2xl">

            <span className="text-violet-300 text-sm font-semibold tracking-widest">
              SPECIAL SHOPPING EVENT
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
              Make Every Purchase
              <span className="text-violet-300"> Worth It.</span>
            </h2>

            <p className="text-gray-300 mt-5 leading-7">
              Discover your favorites, explore new arrivals
              and find something special for yourself.
            </p>

            <Link
              to="/main/products"
              className="inline-block bg-white text-violet-950 hover:bg-violet-100 px-8 py-4 rounded-xl font-bold mt-8 transition"
            >
              Start Shopping →
            </Link>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="text-center mb-12">

          <p className="text-violet-400 text-sm font-semibold tracking-widest">
            THE E-COMM DIFFERENCE
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Shopping Made Better
          </h2>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {[
            {
              icon: "🚚",
              title: "Fast Delivery",
              desc: "Get your favorite products delivered to your doorstep.",
            },
            {
              icon: "🔒",
              title: "Secure Shopping",
              desc: "Enjoy a safe and reliable shopping experience.",
            },
            {
              icon: "✦",
              title: "Premium Quality",
              desc: "Discover carefully selected products for your lifestyle.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="bg-[#13131d] border border-white/5 rounded-2xl p-8 text-center hover:border-violet-500/40 transition"
            >

              <div className="text-4xl">{item.icon}</div>

              <h3 className="font-bold text-xl mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-6">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default HomePage;
