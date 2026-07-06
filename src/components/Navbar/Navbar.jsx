import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Education",
    "Leadership",
    "Certifications",
    "Soft Skills",
    "Contact",
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isOpen
          ? "bg-[#ff2a2a] py-4"
          : isScrolled
          ? "bg-white/70 backdrop-blur-xl py-3 border-b border-gray-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          className={`text-2xl font-black tracking-tight transition-colors duration-500 ${
            isOpen || !isScrolled ? "text-white" : "text-gray-900"
          }`}
        >
          Manasa <span className="text-[#ff2a2a]">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-7">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
              className={`font-semibold text-sm tracking-wide relative group transition-colors duration-500 ${
                isScrolled
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-white hover:text-red-400"
              }`}
            >
              {link}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-500 ${
              isScrolled
                ? "bg-black text-white hover:bg-red-500"
                : "bg-white/10 border border-white text-white hover:bg-white hover:text-black"
            }`}
          >
            Let's Connect
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden ${
            isOpen || !isScrolled ? "text-white" : "text-black"
          }`}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#ff2a2a] px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                onClick={() => setIsOpen(false)}
                className="text-white font-bold"
              >
                {link}
              </a>
            ))}

            <a
              href="#contact"
              className="bg-white text-red-500 py-3 rounded-full text-center font-bold"
            >
              Let's Connect
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;