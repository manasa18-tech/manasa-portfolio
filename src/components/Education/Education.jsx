import React from "react";
import { motion } from "framer-motion";

const education = [
  {
    year: "2023 - 2027",
    degree: "Bachelor of Technology (Information Technology)",
    institute: "Bhoj Reddy Engineering College for Women",
    score: "CGPA: 8.22",
  },
  {
    year: "2021 - 2023",
    degree: "Intermediate (MPC)",
    institute: "Sahithi Junior College for Girls",
    score: "93.1%",
  },
  {
    year: "2020 - 2021",
    degree: "SSC",
    institute: "Krishnaveni Talent School",
    score: "CGPA: 10.0",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-zinc-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-red-500 uppercase tracking-[8px] mb-3">
            Education
          </p>

          <h2 className="text-5xl font-bold">
            Academic <span className="text-red-500">Journey</span>
          </h2>
        </div>

        <div className="space-y-8">

          {education.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-black border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition duration-300"
            >
              <div className="flex justify-between flex-wrap gap-3 mb-4">
                <h3 className="text-2xl font-bold">
                  {item.degree}
                </h3>

                <span className="text-red-500">
                  {item.year}
                </span>
              </div>

              <h4 className="text-lg text-gray-300 mb-3">
                {item.institute}
              </h4>

              <p className="text-gray-400">
                {item.score}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;