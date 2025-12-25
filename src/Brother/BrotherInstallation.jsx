import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CTA from "../components/CTASection";

const BrotherInstallation = () => {
  const navigate = useNavigate();

  const [openPopup, setOpenPopup] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showError, setShowError] = useState(false);

  const buttonStyle =
    "bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow transition";

  const startInstallation = (e) => {
    e.preventDefault();
    setInstalling(true);
    setProgress(0);
  };

  useEffect(() => {
    if (!installing) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(timer);
          setShowError(true);

          setTimeout(() => {
            navigate("/Brother-error");
          }, 2500);

          return 90;
        }
        return prev + 1;
      });
    }, 70);

    return () => clearInterval(timer);
  }, [installing, navigate]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================= HERO INSTALL SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-5">
            Brother Printer Driver Installation
          </h1>

          <p className="text-gray-700 mb-6 max-w-xl leading-relaxed">
            Download and install the official Brother printer driver to ensure
            seamless printing, scanning, and device performance. Our guided
            installer automatically detects your operating system and printer model.
          </p>

          <ul className="space-y-2 text-gray-700 mb-8 list-disc list-inside">
            <li>Compatible with Windows & macOS</li>
            <li>Secure & official Brother installer</li>
            <li>Automatic driver detection</li>
          </ul>

          <button onClick={() => setOpenPopup(true)} className={buttonStyle}>
            Install Printer Driver
          </button>
        </div>

        {/* RIGHT */}
        <div>
          <img
            src="https://img.freepik.com/premium-photo/modern-office-multifunction-printer-office-background-ai-generative_653154-6089.jpg?w=2000"
            alt="Brother Installation"
            className="rounded-2xl shadow-xl w-full"
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <CTA />

      {/* ================= SECOND SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16 bg-white rounded-3xl shadow grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-5">
            Before you begin installation
          </h2>

          <p className="text-gray-700 mb-4">
            Please ensure the following steps are completed to avoid installation issues:
          </p>

          <ul className="space-y-3 text-gray-700 list-disc list-inside">
            <li>Printer is powered ON</li>
            <li>Stable internet connection</li>
            <li>USB or Wi-Fi configured properly</li>
            <li>Temporarily disable antivirus</li>
          </ul>
        </div>

        <div>
          <img
            src="https://www.brother.co.th/-/media/ap2/global/brand-awareness/printer/mobile/printer_banner_mb_w.webp?rev=22e4729e6f5341b799a1117c397ea93b"
            alt="Printer setup"
            className="rounded-2xl shadow w-full"
          />
        </div>
      </section>

      {/* ================= POPUP INSTALLER ================= */}
      {openPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-8 relative">

            <h3 className="text-2xl font-semibold mb-2">
              Brother Driver Installation Wizard
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Enter the required details to continue installation
            </p>

            {!installing ? (
              <form onSubmit={startInstallation} className="space-y-4">

                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <select
                  required
                  className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select Operating System</option>
                  <option>Windows 11</option>
                  <option>Windows 10</option>
                  <option>macOS</option>
                </select>

                <select
                  required
                  className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Connection Type</option>
                  <option>USB Connection</option>
                  <option>Wireless (Wi-Fi)</option>
                </select>

                <p className="text-xs text-gray-500">
                  By continuing, you agree to install official Brother software.
                  Your information is kept secure.
                </p>

                <button type="submit" className={buttonStyle + " w-full"}>
                  Begin Installation
                </button>
              </form>
            ) : (
              <div>
                <p className="text-gray-700 mb-3 font-medium">
                  Installing Brother printer components…
                </p>

                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-3 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  {progress}% completed
                </p>

                {showError && (
                  <p className="text-red-600 font-semibold mt-4">
                    Installation failed. Redirecting to Brother Support…
                  </p>
                )}
              </div>
            )}

            {!installing && (
              <button
                onClick={() => setOpenPopup(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BrotherInstallation;

