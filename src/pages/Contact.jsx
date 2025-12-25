import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let temp = {};

    if (!form.name.trim()) temp.name = "Full name is required";
    else if (form.name.length < 3)
      temp.name = "Name must be at least 3 characters";

    if (!form.email.trim()) temp.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      temp.email = "Enter a valid email address";

    if (!form.phone) temp.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone))
      temp.phone = "Phone number must be 10 digits";

    if (!form.message.trim()) temp.message = "Message is required";
    else if (form.message.length < 10)
      temp.message = "Message must be at least 10 characters";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSuccess(false);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <div className="w-full">

      {/*  HERO*/}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Printer Driver Support & Assistance
            </h1>
            <p className="text-gray-300 mt-5 max-w-lg">
              Get expert help with printer drivers, installation issues,
              compatibility errors, and performance problems.
            </p>
          </div>

          <img
            src="https://images.websitebuilderexpert.com/wp-content/uploads/2023/02/13045442/Contact-Us-Page-Examples.jpg"
            alt="Support"
            className="rounded-2xl shadow-xl w-full"
          />
        </div>
      </section>

      {/*  CONTACT SECTION  */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">

          {}
          <div className="grid md:grid-cols-2 gap-10 items-stretch">

            {}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col justify-between min-h-[520px]">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  Contact Our Support Team
                </h2>
                <p className="text-gray-600 mt-4">
                  Fill out the form and our printer driver specialists will
                  contact you shortly.
                </p>

                <ul className="mt-6 space-y-4 text-gray-700">
                  <li>• Driver installation & setup</li>
                  <li>• Printer not detected issues</li>
                  <li>• Windows / macOS compatibility</li>
                  <li>• Error & performance troubleshooting</li>
                </ul>
              </div>

              <p className="text-sm text-gray-500 mt-8">
                🔒 Your information is secure and never shared.
              </p>
            </div>

            {}
            <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[520px] flex items-center">
              <form onSubmit={handleSubmit} className="space-y-5 w-full">

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    errors.name && "border-red-500"
                  }`}
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    errors.email && "border-red-500"
                  }`}
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  maxLength="10"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value.replace(/[^0-9]/g, ""),
                    })
                  }
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    errors.phone && "border-red-500"
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Describe your issue"
                  value={form.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    errors.message && "border-red-500"
                  }`}
                />
                {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}

                <button
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>

                {success && (
                  <p className="text-green-600 text-center font-medium">
                    ✅ Request submitted successfully
                  </p>
                )}
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;





