import React from "react";

import { NavLink, useNavigate } from "react-router";
import { useSelector } from "react-redux";

import { CircleUserRound, LogOut, ShoppingCart } from "lucide-react";

function NavBar() {
  let { user } = useSelector((store) => store.auth);

  let navigate =useNavigate()

  return (
    <>
      <nav className="  fixed top-0 left-0 right-0 z-50 flex  justify-between items-center p-4 bg-gray-600">
        <div>
          <h1 className="text-xl italic font-bold ">SkyMart</h1>
        </div>

        <div className="flex gap-5 text-xl">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "text-orange-600  border-b-2 border-orange-600"
                : "text-white "
            }
            to={"/main"}
            end
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "text-orange-600  border-b-2 border-orange-600"
                : "text-white "
            }
            to={"/main/shop"}
          >
            Shop
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "text-orange-600  border-b-2 border-orange-600"
                : "text-white "
            }
            to={"/main/about"}
          >
            About
          </NavLink>
        </div>

        <div className="flex gap-5 items-center  ">
          <div onClick={()=>navigate("/main/cart")} className="flex items-center gap-1 cursor-pointer">
            <p>Cart</p>

            <ShoppingCart size={20} />
          </div>

          <div className="flex  items-center gap-1">
            <CircleUserRound size={20} />
            <p>{user?.username}</p>
          </div>

          <div className="flex items-center gap-1 cursor-pointer">
            <p>Logout</p>
            <LogOut size={20} className="text-red-600" />
          </div>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
