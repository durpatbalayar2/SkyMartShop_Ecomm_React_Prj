import React from "react";
import { NavLink } from "react-router";

function Footer() {
  return (
    <footer className="bg-gray-900   text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Sky<span className="text-indigo-500">Mart</span>
            </h2>

            <p className="text-sm leading-6 text-gray-400">
              Your one-stop destination for quality products.
              Shop your favorite products at the best prices
              with a seamless shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <NavLink to="/main" className="hover:text-indigo-400 transition">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/main/shop" className="hover:text-indigo-400 transition">
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink to="/main/about" className="hover:text-indigo-400 transition">
                  About
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Shipping Information
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Get In Touch
            </h3>

            <p className="text-sm text-gray-400 mb-3">
              Have questions? Feel free to contact us.
            </p>

            <a
              href="mailto:support@ecomm.com"
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              support@skymart.com
            </a>

            <div className="flex gap-4 mt-5 text-sm font-medium">
              <a href="#" className="hover:text-indigo-400">Instagram</a>
              <a href="#" className="hover:text-indigo-400">Facebook</a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} SkyMart Shop. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Designed with ❤️ for a better shopping experience.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;