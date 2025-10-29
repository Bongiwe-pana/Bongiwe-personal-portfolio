import React from 'react';
import { FaGithub, FaEnvelope, FaPhone, FaGlobe } from 'react-icons/fa';

const Contacts = () => {
  return (
    <div className="bg-slate-900 text-white py-20" id="contacts">
      <div className="container mx-auto px-8 md:px-16 lg:px-24 text-center">
        <h2 className="text-4xl font-bold mb-8">Contact Me</h2>

        <div className="space-y-4 text-lg">
          <p className="flex justify-center items-center gap-2">
            <FaPhone className="text-cyan-400" /> +27 69 100 7346
          </p>
          <p className="flex justify-center items-center gap-2">
            <FaEnvelope className="text-cyan-400" /> bongiwedubepana@gmail.com
          </p>
          <p className="flex justify-center items-center gap-2">
            <FaGithub className="text-cyan-400" />
            <a
              href="https://github.com/Bongiwe-pana"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300"
            >
              github.com/Bongiwe-pana
            </a>
          </p>
          <p className="flex justify-center items-center gap-2">
            <FaGlobe className="text-cyan-400" /> South Africa
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
