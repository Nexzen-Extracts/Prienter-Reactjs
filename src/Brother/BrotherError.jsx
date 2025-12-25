import React from "react";
import { useNavigate } from "react-router-dom";
import CTA from "../components/CTASection";

const SUPPORT_NUMBER = "+18001234567";

const BrotherError = () => {
  const navigate = useNavigate();

  const primaryBtn =
    "bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition duration-300";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================= ERROR HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block mb-3 px-4 py-1 text-sm font-semibold text-red-700 bg-red-100 rounded-full">
            Error Code: C0000022
          </span>

          <h1 className="text-4xl font-bold text-red-600 mb-4">
            Installation Interrupted
          </h1>

          <p className="text-gray-700 mb-6 max-w-xl leading-relaxed">
            The printer driver installation encountered a critical system error
            and could not complete successfully.
          </p>

          <ul className="space-y-2 text-gray-700 mb-8 list-disc list-inside">
            <li>Driver compatibility issue</li>
            <li>Network interruption</li>
            <li>Security software blocking installation</li>
          </ul>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/Brother-installation")}
              className={primaryBtn}
            >
              Retry Installation
            </button>

            <a
              href={`tel:${SUPPORT_NUMBER}`}
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
            >
              Call Brother Support
            </a>
          </div>

          {/* WARNING */}
          <div className="mt-6 p-4 border-l-4 border-red-500 bg-red-50 rounded-md">
            <p className="text-sm text-red-700 font-medium">
              ⚠ Warning: Do not retry the installation manually. It may damage
              your printer and could void your warranty.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1588702547923-7093a6c3ba33"
            alt="Printer installation error"
            loading="lazy"
            className="rounded-2xl shadow-xl w-full"
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <CTA />

      {/* ================= SUPPORT SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16 bg-white rounded-3xl shadow grid md:grid-cols-2 gap-14 items-center mt-16">

        <div>
          <h2 className="text-3xl font-semibold mb-4">
            Need Immediate Assistance?
          </h2>

          <p className="text-gray-700 mb-6">
            Our certified printer experts are available 24/7 to resolve driver
            errors and complete your installation safely.
          </p>

          <ul className="space-y-3 text-gray-700 list-disc list-inside">
            <li>One-on-one guided installation</li>
            <li>Fix driver & connectivity issues</li>
            <li>Compatible driver verification</li>
            <li>Secure & trusted support</li>
          </ul>

          <div className="mt-8 flex gap-4 flex-wrap">
            <a href={`tel:${SUPPORT_NUMBER}`} className={primaryBtn}>
              Talk to an Expert
            </a>

            <button
              onClick={() => navigate("/")}
              className="border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Go to Home
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7"
            alt="Brother technical support"
            loading="lazy"
            className="rounded-2xl shadow w-full"
          />
        </div>
      </section>
    </div>
  );
};

export default BrotherError;

