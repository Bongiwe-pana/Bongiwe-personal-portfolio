import React from 'react'
import HeroImage from '../assets/1548259944009.jpg'
function Hero() {
  return (
    <div className='b-g bg-slate-900 text-white text-center py-16'>
      <img src={HeroImage} alt=''
     className="mx-auto mb-8 w-48 rounded-full object-cover transform transition-transform duration-300 hover:scale-105"/>
      <h1 className='text-4xl font-bold'>
        I'am {""}
        <span className=' b-g-clip-text bg-linear-to-r from-cyan-300'>Bongiwe Dube</span>
,Aspiring Full-stack Developer
        </h1>
      <p className='mt-4 text-lg text-bg-slate-900 '> HR professional transitioning into tech</p>
    
    <a
          href="#Contact"
          className="hidden md:inline bg-linear-to-r from-slate-900 to-cyan-300 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full ml-4"
        >
          Connect with me
        </a>
        </div>
  )
}

export default Hero
