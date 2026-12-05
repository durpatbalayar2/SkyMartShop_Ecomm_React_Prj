import React from "react";
import NavBar from "../components/NavBar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-black text-white">
      <NavBar />

      <div className="w-full min-w-0 p-2 pt-20">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

export default MainLayout;