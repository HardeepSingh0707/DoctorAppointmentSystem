import React from 'react';

const Topbar = () => {
  return (
    <div className="bg-green-900 text-white py-2 text-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Contact Information */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 mb-2 md:mb-0">
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-phone text-green-200"></i>
              <span>Emergency Call: +1 (234) 567-8900</span>
            </div>

            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-clock text-green-200"></i>
              <span>Working Hours: 10:00 AM - 10:00 PM</span>
            </div>

            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-envelope text-green-200"></i>
              <span>Email: info@medicare.com</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex space-x-3">
            <a 
              href="#" 
              className="w-7 h-7 flex items-center justify-center rounded-full bg-green-700 hover:bg-green-800 transition-colors duration-200"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook-f text-xs"></i>
            </a>
            <a 
              href="#" 
              className="w-7 h-7 flex items-center justify-center rounded-full bg-green-700 hover:bg-green-800 transition-colors duration-200"
              aria-label="Twitter"
            >
              <i className="fa-brands fa-twitter text-xs"></i>
            </a>
            <a 
              href="#" 
              className="w-7 h-7 flex items-center justify-center rounded-full bg-green-700 hover:bg-green-800 transition-colors duration-200"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram text-xs"></i>
            </a>
            <a 
              href="#" 
              className="w-7 h-7 flex items-center justify-center rounded-full bg-green-700 hover:bg-green-800 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in text-xs"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;