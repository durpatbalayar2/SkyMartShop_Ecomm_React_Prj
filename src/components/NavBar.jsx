import React from "react";
import { NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { CircleUserRound, LogOut, ShoppingCart } from "lucide-react";
import { removeUser } from "../features/authSlice";
import { toast } from "react-toastify";

function NavBar() {
  const { user } = useSelector((store) => store.auth);

  const cartItems = useSelector((state) => state.cart.items);

  // Calculate total quantity of all cart products
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Logout logic
  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    dispatch(removeUser());
    navigate("/");
    toast.warn("User loggedout")
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 bg-gray-600">
      <div>
        <h1 className="text-xl italic font-bold">SkyMart</h1>
      </div>

      <div className="flex gap-5 text-xl">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-orange-600 border-b-2 border-orange-600"
              : "text-white"
          }
          to="/main"
          end
        >
          Home
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-orange-600 border-b-2 border-orange-600"
              : "text-white"
          }
          to="/main/shop"
        >
          Shop
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-orange-600 border-b-2 border-orange-600"
              : "text-white"
          }
          to="/main/about"
        >
          About
        </NavLink>
      </div>

      <div className="flex gap-5 items-center">
        {/* Cart */}
        <div
          onClick={() => navigate("/main/cart")}
          className="relative flex items-center gap-1 cursor-pointer text-white"
        >
          <ShoppingCart size={22} />

          {cartCount > 0 && (
            <span className="absolute -top-3 -right-3 bg-violet-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-1 text-white">
          <CircleUserRound size={20} />
          <p>{user?.username}</p>
        </div>

        {/* Logout */}
        <div
          onClick={handleLogout}
          className="flex items-center gap-1 cursor-pointer text-white"
        >
          <p>Logout</p>
          <LogOut size={20} className="text-red-400" />
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
