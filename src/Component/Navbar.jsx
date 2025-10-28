import React from 'react'


function Navbar() {
  return (
    <nav className='bg-slate-900 text-cyan-300 px-8 md:px-16 lg:px-24'>
      <div className='container py-2 flex justify-center md:justify-between items-center'>
    <div className=' text-2xl font-extrabold hidden md:inline text-shadow-6xs'>Bongiwe Dube</div>
    <div>
     
      <a href='#Home' className='hover text-cyan-300  '>Home</a>
       <a href='#About' className='hover text-cyan-300  '>About</a>
        <a href='#Services'className='hover text-cyan-300 '>Services</a>
         <a href='#Projects'className='hover text-cyan-300 '>Projects</a>
          
    </div>
    <button className='bg-linear-to-r from bg-slate-900 to to-cyan-300 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'>contact me</button>
    </div>
    </nav>

  )
}

export default Navbar