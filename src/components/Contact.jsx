import React from "react";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "9745a8f5-1ce6-4883-8e96-e7398e61c87a");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      alert("✅ Message sent successfully!");
      event.target.reset();
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#D5E3F3] text-[#183453] py-16 px-6 lg:px-20"
    >
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">Get in Touch</h2>
        <p className="mt-2 text-lg">
          I’m open to new projects. Drop me a message 🚀
        </p>
      </div>

      {/* Contact Container */}
      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Left Side - Info */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">Let's Talk</h3>
          <p className="mb-6">
            I'm available to collaborate on exciting projects. You can reach me
            anytime using the details below:
          </p>

          <div className="space-y-4">
            <p className="flex items-center space-x-3">
              <span className="font-semibold">📧</span>
              <span>ritikaphogat233@gmail.com</span>
            </p>
            <p className="flex items-center space-x-3">
              <span className="font-semibold">📞</span>
              <span>+91 8222001292</span>
            </p>
            <p className="flex items-center space-x-3">
              <span className="font-semibold">📍</span>
              <span>Haryana, Rohtak</span>
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <form
          onSubmit={onSubmit}
          className="bg-white rounded-xl shadow-lg p-8 space-y-4"
        >
          <div>
            <label className="block mb-2 font-medium">Your Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#183453] focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Your Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#183453] focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Message</label>
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Write your message..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#183453] focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#183453] text-white py-3 rounded-lg font-semibold hover:bg-[#2F65A3] transition"
          >
            Submit Now
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;