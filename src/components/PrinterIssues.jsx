import React from "react";

const issues = [
  {
    title: "Paper Jam",
    description: "Quickly clear paper jams and get your printer running again.",
    icon: "📄",
  },
  {
    title: "Low Ink/Toner",
    description: "Check levels and replace cartridges to maintain print quality.",
    icon: "🖋️",
  },
  {
    title: "Connectivity Issues",
    description: "Fix Wi-Fi or USB connection problems in minutes.",
    icon: "🌐",
  },
  {
    title: "Driver Errors",
    description: "Update or reinstall drivers for seamless printing.",
    icon: "💻",
  },
];

const PrinterIssues = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Most Common Printer Issues</h2>
        <p className="text-gray-600 mb-12 text-lg">
          Solve these common issues quickly with our expert guides
        </p>
        <div className="grid md:grid-cols-4 gap-6">
          {issues.map((issue, idx) => (
            <div
              key={idx}
              className="border-2 border-transparent rounded-xl p-6 bg-white hover:border-blue-500 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-4">{issue.icon}</div>
              <h3 className="font-semibold mb-2 text-xl">{issue.title}</h3>
              <p className="text-gray-600 text-sm">{issue.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinterIssues;

