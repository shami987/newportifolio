import React from "react";
// import robot from "../assets/robot.jpg"; // replace with your actual robot image path

function Contact() {
  return (
    <section
      id="contact"
      className="flex items-center justify-center px-10 md:px-20 py-16 bg-[#0b0b16] text-white"
    >
      {/* Right side - Form */}
      <div className="w-full max-w-lg text-center">
        <h2 className="text-4xl font-bold mb-6 text-center text-center">
          Contact <span className="text-purple-400">Us</span>
        </h2>

        <form
          action="#"
          method="POST"
          className="flex flex-col space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Your name"
            className="p-3 rounded-md bg-[#1b1b2b] border border-gray-700 focus:border-purple-500 outline-none "
          />
          <input
            type="email"
            placeholder="Your email"
            className="p-3 rounded-md bg-[#1b1b2b] border border-gray-700 focus:border-purple-500 outline-none"
          />
          <textarea
            rows="4"
            placeholder="Your message"
            className="p-3 rounded-md bg-[#1b1b2b] border border-gray-700 focus:border-purple-500 outline-none resize-none"
          ></textarea>

          <button
            type="submit"
            className="border border-purple-500 text-white py-3 rounded-md hover:bg-purple-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
