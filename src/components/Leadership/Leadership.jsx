import React from "react";
import { motion } from "framer-motion";

const leadershipData = [
  {
    title: "Myntra HackerRamp WeForShe 2025",
    subtitle: "Participant",
    description:
      "Participated in Myntra HackerRamp WeForShe challenge, gaining exposure to problem solving and innovative software development.",
  },
  {
    title: "Department Handball Representative",
    subtitle: "Sports Leadership",
    description:
      "Represented the Information Technology department in Handball, demonstrating teamwork, leadership, discipline, and sportsmanship.",
  },
  {
    title: "College Cultural Activities",
    subtitle: "Active Participant",
    description:
      "Actively participated in various college cultural events and dance performances, improving confidence and collaboration.",
  },
  {
    title: "Technical Workshops",
    subtitle: "Continuous Learning",
    description:
      "Participated in workshops on Artificial Intelligence, R Programming, Power BI, Machine Learning, and modern web technologies.",
  },
];

function Leadership() {
  return (
    <section
      id="leadership"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">
          <p className="text-red-500 uppercase tracking-[8px] mb-3">
            Leadership
          </p>

          <h2 className="text-5xl font-bold">
            Leadership & <span className="text-red-500">Engagement</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {leadershipData.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-2">
                {item.title}
              </h3>

              <p className="text-red-500 mb-4">
                {item.subtitle}
              </p>

              <p className="text-gray-400 leading-7">
                {item.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Leadership;