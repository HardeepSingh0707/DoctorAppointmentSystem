import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {motion} from "motion/react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(localStorage.getItem("userLoggedIn") === "true");
    };
    checkAuth();
    window.addEventListener("authChange", checkAuth);
    window.addEventListener("storage", checkAuth);
    return () => {
      window.removeEventListener("authChange", checkAuth);
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userLoggedIn");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    
    <nav className="bg-white-600 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
              alt="DocBook Logo" 
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-xl font-semibold text-sea-green-600">DocBook</span>
          </div>

          {/* Mobile Menu Icon */}
          <div 
            className="md:hidden text-2xl cursor-pointer text-gray-700 hover:text-sea-green-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>

          {/* Navigation Links */}
          <ul className={`
            ${menuOpen ? 'flex' : 'hidden'} 
            md:flex 
            flex-col md:flex-row 
            absolute md:relative 
            top-16 md:top-0 
            left-0 w-full md:w-auto 
            bg-white md:bg-transparent 
            shadow-md md:shadow-none 
            p-4 md:p-0 
            space-y-2 md:space-y-0 
            md:space-x-6
            z-40
          `}>
            <li>
              <Link 
                to="/" 
                className="block py-2 px-3 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 md:hover:bg-transparent rounded transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>

            {/* Departments Dropdown */}
            {/* <li 
              className="relative"
              onMouseEnter={() => setDropdown(true)}
              onMouseLeave={() => setDropdown(false)}
            >
              <Link 
                to="#" 
                className="block py-2 px-3 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 md:hover:bg-transparent rounded transition-colors duration-200"
              >
                Departments ▾
              </Link>

              {/* Dropdown Menu */}
               {/* {dropdown && (
                <ul className="
                  absolute left-0 mt-1 
                  bg-white shadow-lg rounded-lg 
                  py-2 min-w-[200px]
                  border border-gray-100
                  z-50
                ">
                  <li>
                    <Link 
                      to="/cardiology" 
                      className="block px-4 py-2 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setMenuOpen(false)}
                    >
                      Cardiology
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/neurology" 
                      className="block px-4 py-2 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setMenuOpen(false)}
                    >
                      Neurology
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/orthopedics" 
                      className="block px-4 py-2 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setMenuOpen(false)}
                    >
                      Orthopedics
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/dermatology" 
                      className="block px-4 py-2 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setMenuOpen(false)}
                    >
                      Dermatology
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/pediatrics" 
                      className="block px-4 py-2 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => setMenuOpen(false)}
                    >
                      Pediatrics
                    </Link>
                  </li>
                </ul>
              )}
            </li> */} 

            <li>
              <Link 
                to="/doctors" 
                className="block py-2 px-3 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 md:hover:bg-transparent rounded transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                Doctors
              </Link>
            </li>

            <li>
              <Link 
                to="/about" 
                className="block py-2 px-3 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 md:hover:bg-transparent rounded transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
            </li>

            <li>
              <Link 
                to="/contact" 
                className="block py-2 px-3 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 md:hover:bg-transparent rounded transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </li>

            <li>
              <Link 
                to="/my-appointments" 
                className="block py-2 px-3 text-black-700 hover:text-sea-green-600 hover:bg-gray-50 md:hover:bg-transparent rounded transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                My Appointments
              </Link>
            </li>

            {/* Auth Buttons */}
            {isLoggedIn ? (
              <li className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-t-0 border-gray-200">
                <Link 
                  to="/profile" 
                  className="flex items-center justify-center space-x-1 px-4 py-2 text-sm font-medium text-sea-green-600 border border-sea-green-600 rounded-lg hover:bg-sea-green-50 transition-colors duration-200"
                  onClick={() => setMenuOpen(false)}
                >
                  <i className="fa-solid fa-user"></i>
                  <span>My Profile</span>
                </Link>
                <button 
                  onClick={() => { handleLogout(); setMenuOpen(false); }}
                  className="flex items-center justify-center space-x-1 px-4 py-2 text-sm font-medium text-black bg-sea-green-600 rounded-lg hover:bg-sea-green-700 transition-colors duration-200"
                >
                  <i className="fa-solid fa-sign-out-alt"></i>
                  <span>Logout</span>
                </button>
              </li>
            ) : (
              <li className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-t-0 border-gray-200">
                <Link 
                  to="/login" 
                  className="flex items-center justify-center space-x-1 px-4 py-2 text-sm font-medium text-sea-green-600 border border-sea-green-600 rounded-lg hover:bg-sea-green-50 transition-colors duration-200"
                  onClick={() => setMenuOpen(false)}
                >
                  <i className="fa-solid fa-user"></i>
                  <span>Login</span>
                </Link>
                <Link 
                  to="/register" 
                  className="flex items-center justify-center space-x-1 px-4 py-2 text-sm font-medium text-black bg-sea-green-600 rounded-lg hover:bg-sea-green-700 transition-colors duration-200"
                  onClick={() => setMenuOpen(false)}
                >
                  <i className="fa-solid fa-user-plus"></i>
                  <span>Register</span>
                </Link>
              </li>
            )}
            
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;