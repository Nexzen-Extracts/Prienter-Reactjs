import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaPrint } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visiblePrinters, setVisiblePrinters] = useState([]);
  const navigate = useNavigate();

  const printers = [
    { name: "EPSON", color: "bg-green-500" },
    { name: "HP", color: "bg-blue-500" },
    { name: "Brother", color: "bg-yellow-500" },
    { name: "Canon", color: "bg-red-500" },
  ];

  const handleDownload = (printer) => {
    navigate(`/${printer.toLowerCase()}`);
  };

 
  useEffect(() => {
    if (isOpen) {
      setVisiblePrinters([]);
      printers.forEach((_, index) => {
        setTimeout(() => {
          setVisiblePrinters((prev) => [...prev, printers[index]]);
        }, index * 150);
      });
    }
  }, [isOpen]);

  return (
    <section className="relative bg-gradient-to-r from-blue-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            <span className="text-blue-600">Fast</span> & Reliable Printer Solutions
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            Troubleshoot your printer issues, install drivers, and get back to printing without delays.
          </p>

          <ul className="space-y-3 mt-4">
            <li className="flex items-center gap-2 text-gray-700">
              <FaCheckCircle className="text-blue-600" /> Quick Driver Installation
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <FaCheckCircle className="text-blue-600" /> 24/7 Customer Support
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <FaCheckCircle className="text-blue-600" /> Hassle-Free Troubleshooting
            </li>
          </ul>

          <div className="flex flex-wrap gap-4 mt-6">
            <button
              onClick={() => setIsOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold 
              hover:bg-blue-700 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
            >
              Get Started
            </button>
            <button
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold
              hover:bg-gray-300 hover:shadow-lg transition duration-300 transform hover:-translate-y-1"
            >
              Learn More
            </button>
          </div>
        </div>

        {}
        <div className="relative">
          <img
            src="https://img.freepik.com/free-photo/side-view-hand-using-office-printer_23-2149628837.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Printer"
            className="rounded-xl shadow-2xl transform hover:scale-105 transition duration-500"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl"></div>

          {}
          <button
            onClick={() => setIsOpen(true)}
            className="absolute bottom-10 right-10 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold
                       shadow-xl hover:bg-blue-700 hover:shadow-2xl transition transform animate-float hover:animate-bounceHover"
          >
            Get Started
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a href="#next-section" className="animate-bounce text-blue-600 text-3xl">
          &#8595;
        </a>
      </div>

      {}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 opacity-40 animate-gradientBackground"></div>

          <div className="relative bg-white rounded-2xl shadow-2xl w-11/12 max-w-lg p-8
                          transform scale-90 opacity-0 animate-popup transition-all duration-500 z-10">
            <button
              className="absolute top-4 right-4 text-gray-500 text-xl font-bold hover:text-gray-700"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Choose Your Printer
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {visiblePrinters.map((printer, index) => (
                <button
                  key={printer.name}
                  onClick={() => handleDownload(printer.name)}
                  className={`${printer.color} text-white py-4 rounded-xl font-semibold flex flex-col items-center justify-center
                             hover:shadow-lg hover:scale-105 transition transform animate-fadeIn`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <FaPrint className="text-2xl mb-2" />
                  {printer.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {}
      <style>
        {`
          @keyframes popup {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-popup {
            animation: popup 0.3s ease-out forwards;
          }

          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px) scale(0.95); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out forwards;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-float {
            animation: float 2s ease-in-out infinite;
          }

          @keyframes bounceHover {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .hover\\:animate-bounceHover:hover {
            animation: bounceHover 0.5s ease-in-out infinite;
          }

          @keyframes gradientBackground {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradientBackground {
            background-size: 200% 200%;
            animation: gradientBackground 8s ease infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
