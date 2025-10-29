import React from "react";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website 1",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      img: project1,
      link: "https://example.com/project1",
    },
    {
      id: 2,
      title: "Portfolio Website 2",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      img: project2,
      link: "https://example.com/project2",
    },
    {
      id: 3,
      title: "Portfolio Website 3",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      img: project3,
      link: "https://example.com/project3",
    },
    {
      id: 4,
      title: "Portfolio Website 4",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      img: project1,
      link: "https://example.com/project4",
    },
    {
      id: 5,
      title: "Portfolio Website 5",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      img: project2,
      link: "https://example.com/project5",
    },
    {
      id: 6,
      title: "Portfolio Website 6",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      img: project3,
      link: "https://example.com/project6",
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 px-8 md:px-20 bg-[#0b0b16] text-white text-center"
    >
      {/* Section Header */}
      <h2 className="text-4xl font-bold mb-4">
        My <span className="text-purple-400">Projects</span>
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        I have built different interactive website as you can see below
      </p>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 cursor-pointer">
        {projects.map((project) => (
          <div
            key={project.id}
            className="relative group overflow-hidden rounded-lg shadow-lg bg-[#1b1b2b]"
          >
            {/* Project Image */}
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Live Preview
              </a>
            </div>

            {/* Project Info */}
            <div className="p-5 text-left">
              <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
              <p className="text-gray-400 text-sm">{project.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
