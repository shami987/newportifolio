import React, { useState } from "react";
import axios from "axios";

function Contact() {
  // Step1:Manage form data
  const [formData, setFormData] = useState({
    name:"",
    email: "",
    message:"",
  });

  const [responseMsg, setResponseMsg] = useState("");

  //step2: Update state as user types
  const handleChange=(e)=> {
    setFormData({...formData, [e.target.name]:e.target.value});
  };

  //step3: Handle form submission
  const handleSubmit=async(e) =>{
    e.preventDefault();
    setResponseMsg("");

    try {
      //send data to Node.js backend
      const res = await axios.post("http://localhost:4000/api/contact", formData);
      setResponseMsg(res.data.message);
      setFormData({name:"", email: "", message: ""}); //clear inputs
    }catch (error) {
      console.error("Error sending message:", error);
      setResponseMsg("Failed to send message. Please try again.");
    }
  };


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
           onSubmit={handleSubmit}
           className="flex flex-col space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-md bg-[#1b1b2b] border border-gray-700 focus:border-purple-500 outline-none "
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-md bg-[#1b1b2b] border border-gray-700 focus:border-purple-500 outline-none"
            required
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            className="p-3 rounded-md bg-[#1b1b2b] border border-gray-700 focus:border-purple-500 outline-none resize-none"
            required
          ></textarea>

          <button
            type="submit"
            className="border border-purple-500 text-white py-3 rounded-md hover:bg-purple-600 transition"
          >
            Send Message
          </button>

          {/*show success or error message */}
          {responseMsg && (
            <p className="mt-3 text-sm text-gray-300">{responseMsg}</p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
