import React from 'react';

function Navbar() {
  return (
    <nav className="bg-slate-900 text-cyan-300 px-8 md:px-16 lg:px-24 sticky top-0 z-50">
      <div className="container py-3 flex justify-center md:justify-between items-center">
        {/* Logo / Name */}
        <div className="text-2xl font-extrabold hidden md:inline">
          Bongiwe Dube
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-sm md:text-base font-medium">
          <a
            href="#Home"
            className="hover:text-white transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="#About"
            className="hover:text-white transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#Projects"
            className="hover:text-white transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href="#Contact"
            className="hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
        </div>

        <a
          href="#Contact"
          className="hidden md:inline bg-linear-to-r from-slate-900 to-cyan-300 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full ml-4"
        >
          Contact Me
        </a>
      </div>
    </nav>
  );
}


export default Navbar;
