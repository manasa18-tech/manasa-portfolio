import React from "react";
import { motion } from "framer-motion";

const softSkills = [
  "Communication",
  "Leadership",
  "Teamwork",
  "Problem Solving",
  "Time Management",
  "Adaptability",
  "Critical Thinking",
  "Creativity",
  "Quick Learner",
  "Presentation Skills",
  "Decision Making",
  "Self Motivation",
];

function SoftSkills() {
  return (
    <section
      id="softskills"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-red-500 uppercase tracking-[8px] mb-3">
            Personal Strengths
          </p>

          <h2 className="text-5xl font-bold">
            Soft <span className="text-red-500">Skills</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-5">

          {softSkills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.08,
                y: -8,
              }}
              className="px-8 py-4 bg-zinc-900 border border-zinc-800 rounded-full text-lg hover:border-red-500 hover:bg-red-500 transition duration-300 cursor-pointer"
            >
              {skill}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default SoftSkills;