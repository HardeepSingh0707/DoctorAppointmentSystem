// In your main Navbar.js file
import React from "react";
import Topbar from "./Topbar";
import NavbarMenu from "./NavbarMenu"; // This imports your component with Register

const Navbar = () => {
  return (
    <div className="w-full bg-white shadow-sm">
      <div className="w-full">
        <div>
          <Topbar />
        </div>
        <div>
          <NavbarMenu /> {/* This renders your menu with Register link */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;