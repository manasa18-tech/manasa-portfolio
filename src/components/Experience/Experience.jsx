import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    company: "Front-End Development Internship",
    duration: "2026",
    role: "Frontend Developer Intern",
    description:
      "Built responsive web applications using HTML, CSS, JavaScript, and React while improving UI/UX and modern frontend development practices.",
  },
  {
    company: "Commonwealth Bank Job Simulation",
    duration: "Forage",
    role: "Software Engineering Virtual Experience",
    description:
      "Completed practical software engineering tasks including coding, debugging, and software development best practices.",
  },
  {
    company: "Deloitte Australia Job Simulation",
    duration: "Forage",
    role: "Data Analytics Virtual Experience",
    description:
      "Worked on data analysis, business insights, visualization, and real-world analytics scenarios.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-red-500 uppercase tracking-[8px] mb-3">
            Experience
          </p>

          <h2 className="text-5xl font-bold">
            My <span className="text-red-500">Journey</span>
          </h2>
        </div>

        <div className="space-y-8">

          {experiences.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition duration-300"
            >
              <div className="flex justify-between flex-wrap gap-3 mb-4">
                <h3 className="text-2xl font-bold">
                  {item.company}
                </h3>

                <span className="text-red-500">
                  {item.duration}
                </span>
              </div>

              <h4 className="text-lg mb-4 text-gray-300">
                {item.role}
              </h4>

              <p className="text-gray-400">
                {item.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;