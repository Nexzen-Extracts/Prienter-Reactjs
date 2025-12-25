import React, { useState } from "react";

const faqs = [
  {
    question: "How do I install my printer driver?",
    answer:
      "Download the latest driver from the official website, run the installer, and follow the on-screen instructions to complete the setup.",
  },
  {
    question: "My printer is not connecting to Wi-Fi. What should I do?",
    answer:
      "Ensure your printer is in range of your Wi-Fi network. Restart both your router and printer, then reconnect via the printer’s network settings.",
  },
  {
    question: "Why is my print quality poor?",
    answer:
      "Check the ink or toner levels, clean the printer heads, and ensure you are using the correct paper type and quality settings.",
  },
  {
    question: "How do I troubleshoot paper jams?",
    answer:
      "Turn off the printer, carefully remove the jammed paper, check the rollers for any debris, and then restart the printer.",
  },
  {
    question: "Can I print from my mobile device?",
    answer:
      "Yes, most modern printers support mobile printing via Wi-Fi or Bluetooth. Install the printer’s official app and follow the instructions to print directly from your device.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 text-center mb-10">
          Get instant answers to common printer problems.
        </p>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-l-4 border-transparent hover:border-blue-600 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <span
                  className={`text-2xl font-bold transition-transform duration-300 ${
                    openIndex === index ? "rotate-45 text-blue-600" : "rotate-0"
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className={`px-6 py-4 text-gray-700 transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

