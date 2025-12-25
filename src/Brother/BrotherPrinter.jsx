import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CTA from "../components/CTASection"; // existing CTA

const BrotherPrinter = () => {
  const [search, setSearch] = useState("");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const primaryBtn =
    "bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:from-indigo-700 hover:to-blue-600 transition-all duration-300 transform hover:-translate-y-1";

  const handleSearch = () => {
    if (!search.trim()) return;
    setLoading(true);
    setProgress(0);
  };

  useEffect(() => {
    if (!loading) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          navigate("/Brother-installation");
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [loading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b  via-white to-white px-6 py-6 space-y-24">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto bg-white rounded-3xl  p-12 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Official <span className="text-blue-600">Brother Printer Driver</span> Download
          </h1>

          <p className="text-gray-700 text-lg">
            Automatically detect and install the correct Brother printer driver for
            Windows and macOS. Secure, fast, and fully compatible.
          </p>

          {!loading ? (
            <>
              <input
                type="text"
                placeholder="Enter Brother Printer Model (e.g. DeskJet 2331)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* Auto search examples */}
              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                {[
                  "Brother DeskJet 2331",
                  "Brother LaserJet Pro M1136",
                  "Brother Ink Tank 410",
                  "Brother Laser 108w",
                ].map((model, i) => (
                  <button
                    key={i}
                    onClick={() => setSearch(model)}
                    className="px-3 py-1 border rounded-full hover:bg-blue-50 hover:border-blue-500 hover:text-blue-600 transition"
                  >
                    {model}
                  </button>
                ))}
              </div>

              <button onClick={handleSearch} className={primaryBtn}>
                Detect & Prepare Driver
              </button>
            </>
          ) : (
            <div className="space-y-5 text-center">
              <div className="relative w-28 h-28 mx-auto">
                <svg className="-rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" stroke="#e5e7eb" strokeWidth="10" fill="none" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="#4f46e5"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray="282"
                    strokeDashoffset={282 - (282 * progress) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-bold text-lg">
                  {progress}%
                </span>
              </div>

              <p className="text-gray-600">
                Detecting printer model & preparing driver…
              </p>
            </div>
          )}

          {/* Trust */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 pt-2">
            <span>✔ Official Drivers</span>
            <span>✔ Malware Free</span>
            <span>✔ Windows & macOS</span>
            <span>✔ 24/7 Support</span>
          </div>
        </div>

        <img
          src="https://img.freepik.com/premium-photo/modern-office-multifunction-printer-office-background-ai-generative_653154-6089.jpg?w=2000"
          alt="Brother Printer"
          className="rounded-3xl shadow-xl w-full h-full object-cover hover:scale-105 transition duration-500"
        />
      </section>

      {/* ================= FEATURES / WHY CHOOSE ================= */}
      <section className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Our Printer Driver
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Guided Setup",
              desc: "Step-by-step driver installation with on-screen guidance.",
            },
            {
              title: "Secure Verification",
              desc: "All drivers are scanned, verified, and malware-free.",
            },
            {
              title: "Full Compatibility",
              desc: "Works seamlessly with all Brother printer models & OS.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative border rounded-2xl p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Circular hover border */}
              <div className="absolute -inset-1 rounded-2xl border-4 border-transparent group-hover:border-blue-400 transition-all duration-300 pointer-events-none"></div>

              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold text-xl group-hover:bg-blue-600 group-hover:text-white border-2 border-blue-600 transition-all duration-300">
                ✓
              </div>

              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <CTA />

      {/* ================= HOW IT WORKS ================= */}
      <section className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-12">
        <h2 className="text-3xl font-bold text-center mb-14">
          Install in 3 Simple Steps
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            { step: "1", title: "Enter Model", desc: "Select your Brother printer model" },
            { step: "2", title: "Detect Driver", desc: "We find the correct driver automatically" },
            { step: "3", title: "Install", desc: "Follow easy installation instructions" },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative border rounded-2xl p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="absolute -inset-1 rounded-2xl border-4 border-transparent group-hover:border-blue-400 transition-all duration-300 pointer-events-none"></div>

              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xl group-hover:bg-white group-hover:text-blue-600 border-2 border-blue-600 transition-all duration-300">
                {item.step}
              </div>

              <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SUPPORT / LAST SECTION WITH IMAGE ================= */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-2xl p-12 items-center">
        {/* Left Content + Cards */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Need Help With Installation?
          </h2>

          <p className="text-gray-700 text-lg">
            If you’re facing issues while installing your Brother printer driver, our
            support experts can guide you step-by-step to resolve errors quickly.
          </p>

          <ul className="space-y-4">
            {[
              "Driver installation errors",
              "Printer not detected",
              "Connection & compatibility issues",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>

          
        </div>

        {/* Right Image */}
        <div>
          <img
            src="https://www.pcworld.com/wp-content/uploads/2024/03/brother-laser-printer.jpg?quality=50&strip=all"
            alt="Support"
            className="rounded-3xl shadow-xl w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>
      </section>

    </div>
  );
};

export default BrotherPrinter;


    




