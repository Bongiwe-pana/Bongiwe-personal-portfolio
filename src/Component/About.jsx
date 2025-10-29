import React from 'react';
import AboutImage from '../assets/pexels-picjumbo-com-55570-196655.jpg';
function About () {
  return (
    
<div className='bg-slate-900 text-white py-20'>
  <div className='container mx-auto px-8 lg:px-24'>
<h2 className='text-4xl font-bold text-center mb-12'>About Me</h2>

<div className='flex flex-col md:flex-row items-center md:space-x-12'>
  <img src={AboutImage} alt=''
  className='w-72 h-80 rounded object-cover mb-8 md:mb-0'/>
  <div className='space-y-6'>
  <p className='text-lg max-w-xl'>
  I am an aspiring full-stack developer with a focus on building modern
  and responsive web applications, with a strong focus on both frontend and backend technologies.
  </p>

    <div className="flex flex-col gap-6 p-6">
      {/* HTML & CSS */}
      <div className="flex items-center gap-4">
        <label htmlFor="htmlcss" className="w-32 text-sm font-medium">
          HTML & CSS
        </label>
        <div className="grow bg-gray-800 rounded-full h-2.5">
          <div
            className="bg-linear-to-r from-slate-900 to-cyan-300 h-2.5 rounded-full"
            style={{ width: '90%' }}
          ></div>
        </div>
      </div>

      {/* JavaScript */}
      <div className="flex items-center gap-4">
        <label htmlFor="javascript" className="w-32 text-sm font-medium">
          JavaScript
        </label>
        <div className="grow bg-gray-800 rounded-full h-2.5">
          <div
            className="bg-linear-to-r from-slate-900 to-cyan-300 h-2.5 rounded-full"
            style={{ width: '75%' }}
          ></div>
        </div>
      </div>

      {/* React */}
      <div className="flex items-center gap-4">
        <label htmlFor="react" className="w-32 text-sm font-medium">
          React
        </label>
        <div className="grow bg-gray-800 rounded-full h-2.5">
          <div
            className="bg-linear-to-r from-slate-900 to-cyan-300 h-2.5 rounded-full"
            style={{ width: '70%' }}
          ></div>
        </div>
      </div>
    </div>
    </div>
    </div>
    </div>
    </div>
  );
};

export default About;
