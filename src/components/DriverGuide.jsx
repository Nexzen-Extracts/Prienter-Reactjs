import React from "react";

const steps = [
  { number: 1, text: "Download the latest driver from the official website." },
  { number: 2, text: "Run the installer and follow on-screen instructions." },
  { number: 3, text: "Connect your printer to the PC using USB or Wi-Fi." },
  { number: 4, text: "Restart your computer and printer after installation." },
];

const DriverGuide = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12">
          Driver Installation Guide
        </h2>

        <div className="flex flex-col md:flex-row gap-12">
          {}
          <div className="md:w-1/2 flex justify-center">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXtJQ_o2GwIVoqWiLBULekx67FK7rIEbwJ9Q&s"
              alt="Driver Guide"
              className="w-full max-w-md h-auto object-cover rounded-xl shadow-2xl transform hover:scale-105 transition duration-500"
            />
          </div>

          {}
          <div className="md:w-1/2 flex flex-col justify-center space-y-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex items-start gap-4 p-4 rounded-lg shadow-lg transition hover:shadow-xl bg-white"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg transform transition duration-500 hover:scale-125 hover:animate-bounce">
                    {step.number}
                  </div>
                </div>
                <p className="text-gray-700 text-lg">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriverGuide;


