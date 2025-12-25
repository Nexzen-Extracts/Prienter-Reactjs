import React from "react";

const boxes = [
  { title: "Paper Jam", text: "Clear jams quickly", img: "📄" },
  { title: "Ink Low", text: "Replace cartridges", img: "🖋️" },
  { title: "Wi-Fi Issue", text: "Reconnect printer", img: "🌐" },
  { title: "Driver Error", text: "Update drivers", img: "💻" },
  { title: "Slow Printing", text: "Optimize settings", img: "⏱️" },
  { title: "Print Smudges", text: "Clean heads", img: "🧼" },
  { title: "Connectivity", text: "Check cables", img: "🔌" },
  { title: "Paper Feed", text: "Adjust rollers", img: "🖨️" },
];

const Troubleshooting = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center">Troubleshooting Guide</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {boxes.map((box, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg p-6 text-center transition-transform transform hover:scale-105 hover:border-blue-500 hover:shadow-xl"
            >
              <div className="text-5xl mb-4">{box.img}</div>
              <h3 className="font-semibold mb-2 text-lg">{box.title}</h3>
              <p className="text-gray-600 text-sm">{box.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Troubleshooting;

