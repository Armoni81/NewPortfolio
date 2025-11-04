'use client'
import { useState } from 'react';

export default function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState(null);

  // Example projects - replace with your actual projects
  const projects = [
    {
      id: 1,
      title: "Stock Tracking Application",
      description: "A full-stack e-commerce solution with real-time inventory management and payment processing.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop",
      tags: ["Angular", "API", "Local Storage"],
      github: "https://github.com/Armoni81/StockApp",
      live: "https://stockapp-1hy3cdst8-armoni-tigners-projects.vercel.app/",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Quiz Application",
      description: "Smart task management app that uses AI to prioritize and categorize your daily tasks.",
      image: "https://images.unsplash.com/photo-1485905457491-49uySSA678U?w=800&h=600&fit=crop",
      tags: ["Next.js", "OpenAI", "PostgreSQL", "Tailwind"],
      github: "https://github.com/yourusername/project2",
      live: "https://project2.com",
      color: "from-emerald-500 to-teal-600"
    },
    {
      id: 3,
      title: "To-Do Application",
      description: "Interactive dashboard for visualizing real-time data with custom charts and filters.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      tags: ["React", "D3.js", "WebSocket", "Express"],
      github: "https://github.com/yourusername/project3",
      live: "https://project3.com",
      color: "from-orange-500 to-red-600"
    },
    {
      id: 4,
      title: "Weather Application",
      description: "Track and analyze social media performance across multiple platforms in one place.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      tags: ["Vue.js", "Firebase", "Chart.js", "API"],
      github: "https://github.com/yourusername/project4",
      live: "https://project4.com",
      color: "from-pink-500 to-rose-600"
    },
    {
      id: 5,
      title: "Weather Forecast App",
      description: "Beautiful weather application with detailed forecasts and interactive maps.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop",
      tags: ["React", "Weather API", "Mapbox", "CSS3"],
      github: "https://github.com/yourusername/project5",
      live: "https://project5.com",
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: 6,
      title: "Portfolio Generator",
      description: "No-code tool for creating stunning developer portfolios in minutes.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      tags: ["React", "TypeScript", "Tailwind", "Vercel"],
      github: "https://github.com/yourusername/project6",
      live: "https://project6.com",
      color: "from-violet-500 to-purple-600"
    }
  ];

  return (
    <main className="flex flex-col items-center pb-60 px-4">
      <div className="max-w-7xl w-full">
        <div className="text-center mb-16 mt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">✨</span>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              COOL THINGS I'VE BUILT
            </h1>
            <span className="text-4xl">✨</span>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A collection of projects I'm proud of. Each one taught me something new.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                
                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center gap-4 transition-opacity duration-300 ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}`}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors text-2xl"
                    onClick={(e) => e.stopPropagation()}
                    title="View on GitHub"
                  >
                    🔗
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors text-2xl"
                    onClick={(e) => e.stopPropagation()}
                    title="View Live Demo"
                  >
                    🚀
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xl ml-2">💻</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${project.color} text-white`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Accent Line */}
              <div className={`h-1 bg-gradient-to-r ${project.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">Want to see more?</p>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <span className="text-xl">📂</span>
            Check out my GitHub
          </a>
        </div>
      </div>
    </main>
  );
}