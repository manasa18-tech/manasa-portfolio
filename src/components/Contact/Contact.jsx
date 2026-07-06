import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

   emailjs.send(
  "service_mn5s3x4",
  "template_e5ed1wf",
  templateParams,
  "0LK62_HA6gOrGLaqb"
)
      .then((response) => {
        console.log("SUCCESS!", response);
        alert("✅ Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);

        alert(
          `❌ Failed to send message

Status: ${error.status || "Unknown"}

Error: ${error.text || JSON.stringify(error)}`
        );
      });
  };

  return (
    <section
      id="contact"
      className="bg-black text-white py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[8px] text-red-500 text-sm">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-black mt-3">
            Let's <span className="text-red-500">Connect</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            I'm always open to internship opportunities, freelance work,
            collaborations, and exciting software development projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-[#111111] border border-red-500 rounded-3xl p-10"
          >
            <h3 className="text-3xl font-bold mb-8">
              Get In Touch
            </h3>

            <div className="space-y-8">

              <div>
                <p className="text-red-500 font-semibold">
                  Email
                </p>
                <p className="text-gray-300 mt-2">
                  manubodiga@gmail.com
                </p>
              </div>

              <div>
                <p className="text-red-500 font-semibold">
                  Location
                </p>
                <p className="text-gray-300 mt-2">
                  Hyderabad, India
                </p>
              </div>

              <div>
                <p className="text-red-500 font-semibold">
                  Looking For
                </p>
                <p className="text-gray-300 mt-2">
                  Front-End Developer • React Developer • Software Developer
                </p>
              </div>

              <div className="flex gap-4 pt-6">
                <a
                  href="https://github.com/manasa18-tech"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-full border border-red-500 hover:bg-red-500 transition"
                >
                  GitHub
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-full border border-red-500 hover:bg-red-500 transition"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-[#111111] border border-red-500 rounded-3xl p-10"
          >
            <div className="space-y-8">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 py-3 outline-none focus:border-red-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 py-3 outline-none focus:border-red-500"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Write your message..."
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 py-3 outline-none resize-none focus:border-red-500"
              />

              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 transition px-8 py-4 rounded-full font-semibold"
              >
                Send Message →
              </button>

            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;