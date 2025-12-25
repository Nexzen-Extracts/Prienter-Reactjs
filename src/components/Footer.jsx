import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {}
        <div>
          <h1 className="text-2xl font-bold text-white mb-3">Prienter</h1>
          <p className="text-sm leading-relaxed text-gray-400">
            Prienter provides reliable printer support, driver installation,
            and troubleshooting solutions to keep your printing smooth and hassle-free.
          </p>
        </div>

        {}
        <div className="grid grid-cols-2 gap-8">
          {}
          <div>
            <h2 className="text-white font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/printers" className="hover:text-white transition">Printers</Link></li>
              <li><Link to="/support" className="hover:text-white transition">Support</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {}
          <div>
            <h2 className="text-white font-semibold mb-4">Policies</h2>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition">Refund Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-white transition">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {}
        <div>
          <h2 className="text-white font-semibold mb-4">Contact Us</h2>

          <div className="space-y-3 text-sm">
            <a
              href="tel:+911234567890"
              className="flex items-center gap-3 hover:text-white transition"
            >
              <FaPhoneAlt /> +1 (877) 419-6726
            </a>

            <a
              href="mailto:info@prienter.shop"
              className="flex items-center gap-3 hover:text-white transition"
            >
              <FaEnvelope /> info@prienter.shop
            </a>
          </div>

          {}
          <div className="flex gap-4 mt-5">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
               className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition">
              <FaFacebookF className="text-white text-sm" />
            </a>

            <a href="https://twitter.com" target="_blank" rel="noreferrer"
               className="p-2 bg-gray-800 rounded-full hover:bg-sky-500 transition">
              <FaTwitter className="text-white text-sm" />
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer"
               className="p-2 bg-gray-800 rounded-full hover:bg-blue-700 transition">
              <FaLinkedinIn className="text-white text-sm" />
            </a>
          </div>
        </div>
      </div>

      {}
      <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Prienter. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;



