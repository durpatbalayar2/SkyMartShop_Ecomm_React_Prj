import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  CircleUserRound,
  LogOut,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { removeUser } from "../features/authSlice";
import { toast } from "react-toastify";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user } = useSelector((store) => store.auth);
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    dispatch(removeUser());
    navigate("/", { replace: true });
    setMenuOpen(false);
    toast.warn("User logged out");
  }

  const navLinkClass = ({ isActive }) =>
    `block transition-colors duration-200 ${
      isActive
        ? "text-orange-400 font-semibold"
        : "text-gray-300 hover:text-white"
    }`;

  function handleNavigation(path) {
    navigate(path);
    setMenuOpen(false);
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900 border-b border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Navbar */}
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <div
            onClick={() => handleNavigation("/main")}
            className="cursor-pointer"
          >
            <h1 className="text-2xl font-bold italic text-white">
              Sky<span className="text-violet-500">Mart</span>
            </h1>
          </div>

          {/* Desktop / Tablet Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8 text-base">
            <NavLink to="/main" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/main/shop" className={navLinkClass}>
              Shop
            </NavLink>

            <NavLink to="/main/about" className={navLinkClass}>
              About
            </NavLink>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* Cart */}
            <button
              onClick={() => navigate("/main/cart")}
              className="relative flex items-center text-gray-200 hover:text-violet-400 transition"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={23} />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-violet-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User - Desktop */}
            <div className="hidden lg:flex items-center gap-2 text-gray-200">
              <CircleUserRound size={21} />
              <span className="max-w-28 truncate">
                {user?.username}
              </span>
            </div>

            {/* Logout - Desktop */}
            <button
              onClick={handleLogout}
              className="hidden md:flex items-center gap-2 text-gray-200 hover:text-red-400 transition"
            >
              <span className="hidden lg:inline">Logout</span>
              <LogOut size={20} className="text-red-400" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white p-1"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-700 py-4 space-y-4">

            <div className="flex items-center gap-2 text-gray-200 pb-2 border-b border-gray-700">
              <CircleUserRound size={20} />
              <span>{user?.username || "User"}</span>
            </div>

            <NavLink
              to="/main"
              end
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/main/shop"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </NavLink>

            <NavLink
              to="/main/about"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>

            <button
              onClick={() => handleNavigation("/main/cart")}
              className="flex items-center gap-2 text-gray-300 hover:text-violet-400 transition"
            >
              <ShoppingCart size={19} />
              Cart ({cartCount})
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;