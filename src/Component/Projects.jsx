import React from 'react';
import zenGardenImage from '../assets/pexels-nandhukumar-312839.jpg';
import watchImage from '../assets/pexels-pixabay-36351.jpg';
import sweetImage from '../assets/pexels-raudys-808941.jpg';

function Projects() {

  const projects = [
    {
      id: 1,
      name: 'Zen Gardens',
      technologies: 'HTML & CSS',
      image: zenGardenImage,
      github: 'https://github.com/Bongiwe-pana/Zen-Gardens.git',
    },
    {
      id: 2,
      name: 'Watch Collection',
      technologies: 'HTML & CSS',
      image: watchImage,
      github: 'https://github.com/Bongiwe-pana/bongiwe-s-clock.git',
    },
    {
      id: 3,
      name: 'Sweet Shop',
      technologies: 'JavaScript & CSS',
      image: sweetImage,
      github: 'https://github.com/Bongiwe-pana/Sweet-Treats-2.git',
    },
  ];

  return (
    <div className="bg-slate-900 text-white py-20" id="projects">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>

        {/* ✅ Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{project.name}</h3>
                <p className="text-cyan-300 mb-4">{project.technologies}</p>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold py-2 px-4 rounded-full transition-colors duration-300"
                >
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
