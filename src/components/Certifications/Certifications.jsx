import React from "react";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "Google Certifications",
    issuer: "Google",
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco",
  },
  {
    title: "Commonwealth Bank Software Engineering Job Simulation",
    issuer: "Forage",
  },
  {
    title: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Forage",
  },
  {
    title: "IBM SkillsBuild - Generative AI Fundamentals",
    issuer: "IBM",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "AI Workshop",
  },
  {
    title: "HackerRank SQL (Basic & Intermediate)",
    issuer: "HackerRank",
  },
  {
    title: "HackerRank Python (Basic)",
    issuer: "HackerRank",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="min-h-screen bg-zinc-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-red-500 uppercase tracking-[8px] mb-3">
            Achievements
          </p>

          <h2 className="text-5xl font-bold">
            My <span className="text-red-500">Certifications</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {certifications.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-black border border-zinc-800 rounded-2xl p-6 hover:border-red-500 transition duration-300"
            >
              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-red-500">
                {item.issuer}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;