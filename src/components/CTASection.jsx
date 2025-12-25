import React from "react";

const CTASection = () => {
  return (
    <section className="bg-gray-900 rounded-xl md:h-[180px] h-auto flex items-center py-6 md:py-0 relative overflow-hidden">
      {}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-gray-700 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-gray-800 rounded-full opacity-20 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 items-center gap-6 relative z-10">

        {}
        <div className="text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 leading-snug">
            Need Quick Printer Support?
          </h2>
          <p className="text-base md:text-lg text-gray-300">
            Resolve printer issues instantly with expert guidance. Install drivers, troubleshoot problems, and get back to printing fast.
          </p>
        </div>

        {}
        <div className="flex md:justify-end mt-4 md:mt-0">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition transform duration-300">
            Chat Now
          </button>
        </div>

      </div>
    </section>
  );
};

export default CTASection;

