import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Fraudulent Internship Offer Detection System",
    tech: "Python • Machine Learning • Data Analysis",
    description:
      "A machine learning system that detects fake internship offers by analyzing job descriptions and company details.",
  },
  {
    title: "BookHaven",
    tech: "Java • MySQL • HTML • CSS",
    description:
      "An online bookstore platform with category filtering, search functionality, and responsive design.",
  },
  {
    title: "Instamart",
    tech: "HTML • CSS • JavaScript",
    description:
      "A grocery e-commerce website with product browsing, ordering, and customer-friendly interface.",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-zinc-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-red-500 uppercase tracking-[8px] mb-3">
            Portfolio
          </p>

          <h2 className="text-5xl font-bold">
            My <span className="text-red-500">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-black border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-red-500 mb-4">
                {project.tech}
              </p>

              <p className="text-gray-400 mb-8">
                {project.description}
              </p>

              <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl">
                View Project
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;