import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-red-500/20 text-white">

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">

        {/* Top */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 border-b border-gray-800 pb-12">

          <div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Manasa<span className="text-red-500">.</span>
            </h2>

            <p className="text-gray-400 mt-3 leading-7 max-w-md">
              Passionate Front-End Developer creating modern, responsive and
              user-friendly web applications with React, JavaScript and Tailwind CSS.
            </p>
          </div>

          <a
            href="#contact"
            className="px-8 py-3 rounded-full bg-red-500 hover:bg-red-600 transition-all duration-300 font-semibold"
          >
            Let's Connect
          </a>

        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-14">

          <div>
            <h3 className="text-xl font-semibold mb-4 text-red-500">
              About
            </h3>

            <p className="text-gray-400 leading-7">
              Front-End Developer
              <br />
              React • JavaScript • Tailwind CSS
              <br />
              UI/UX • Web Development
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-red-500">
              Education
            </h3>

            <p className="text-gray-400 leading-7">
              B.Tech Information Technology
              <br />
              Hyderabad, India
            </p>

            <a
              href="#projects"
              className="inline-block mt-4 hover:text-red-500 transition"
            >
              View Projects →
            </a>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-red-500">
              Contact
            </h3>

            <a
              href="mailto:manubodiga@gmail.com"
              className="block hover:text-red-500 transition mb-3"
            >
              manubodiga@gmail.com
            </a>

            <a
              href="https://github.com/manasa18-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-red-500 transition"
            >
              GitHub
            </a>
             <a
              href="https://www.linkedin.com/in/manasa-bodiga"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-red-500 transition"
            >
              Linkedin
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Manasa. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Built with using React & Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;