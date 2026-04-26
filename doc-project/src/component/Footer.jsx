import React from 'react';
import { FaHeart, FaMapPin, FaPhone, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaHeart className="w-6 h-6 text-red-500" />
              <h3 className="text-xl font-bold">DocCare</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted healthcare companion providing quality medical services and expert doctors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/doctors" className="hover:text-white transition">
                  Doctors
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/department/Cardiology" className="hover:text-white transition">
                  Cardiology
                </a>
              </li>
              <li>
                <a href="/department/Neurology" className="hover:text-white transition">
                  Neurology
                </a>
              </li>
              <li>
                <a href="/department/Orthopedics" className="hover:text-white transition">
                  Orthopedics
                </a>
              </li>
              <li>
                <a href="/department/Dermatology" className="hover:text-white transition">
                  Dermatology
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <FaMapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>123 Medical Plaza, Healthcare City</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="w-5 h-5 text-red-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="w-5 h-5 text-red-500" />
                <span>info@doccare.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-800" />

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; {currentYear} DocBook. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
